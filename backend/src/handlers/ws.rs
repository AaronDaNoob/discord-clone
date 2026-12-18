use axum::{
    extract::{
        ws::{Message as WsMessage, WebSocket, WebSocketUpgrade},
        Path, Query, State,
    },
    http::StatusCode,
    response::IntoResponse,
};
use futures_util::{SinkExt, StreamExt};
use jsonwebtoken::{decode, DecodingKey, Validation};
use serde::Deserialize;
use uuid::Uuid;

use crate::{auth::Claims, state::AppState};

#[derive(Deserialize)]
pub struct WsParams {
    pub token: Option<String>,
}

pub async fn ws_handler(
    State(state): State<AppState>,
    Path(channel_id): Path<Uuid>,
    Query(params): Query<WsParams>,
    ws: WebSocketUpgrade,
) -> impl IntoResponse {
    let token = match params.token {
        Some(t) => t,
        None => return StatusCode::UNAUTHORIZED.into_response(),
    };

    let secret = &state.config.jwt_secret;
    let claims = match decode::<Claims>(
        &token,
        &DecodingKey::from_secret(secret.as_bytes()),
        &Validation::default(),
    ) {
        Ok(data) => data.claims,
        Err(_) => return StatusCode::UNAUTHORIZED.into_response(),
    };

    ws.on_upgrade(move |socket| handle_socket(socket, state, channel_id, claims.sub))
}

async fn handle_socket(socket: WebSocket, state: AppState, channel_id: Uuid, user_id: Uuid) {
    let (mut sender, mut receiver) = socket.split();

    let tx = state.get_broadcast_sender(channel_id).await;
    let mut rx = tx.subscribe();

    // Task to forward broadcast messages to WebSocket client
    let mut send_task = tokio::spawn(async move {
        while let Ok(msg) = rx.recv().await {
            if let Ok(json) = serde_json::to_string(&msg) {
                if sender.send(WsMessage::Text(json)).await.is_err() {
                    break;
                }
            }
        }
    });

    // Task to receive messages from WebSocket client
    let state_clone = state.clone();
    let mut recv_task = tokio::spawn(async move {
        while let Some(Ok(msg)) = receiver.next().await {
            if let WsMessage::Text(text) = msg {
                #[derive(Deserialize)]
                struct ClientMsg {
                    #[serde(rename = "type")]
                    event_type: Option<String>,
                    content: Option<String>,
                    attachments: Option<serde_json::Value>,
                }

                if let Ok(payload) = serde_json::from_str::<ClientMsg>(&text) {
                    if payload.event_type.as_deref() == Some("typing") {
                        // Broadcast typing event
                        let typing_msg = crate::models::Message {
                            id: Uuid::new_v4(),
                            channel_id,
                            user_id,
                            content: "__TYPING__".to_string(),
                            attachments: None,
                            created_at: chrono::Utc::now(),
                            updated_at: chrono::Utc::now(),
                        };
                        let _ = tx.send(typing_msg);
                    } else if let Some(content) = payload.content {
                        let message_id = Uuid::new_v4();
                        if let Ok(db_msg) = sqlx::query_as::<_, crate::models::Message>(
                            r#"
                            INSERT INTO messages (id, channel_id, user_id, content, attachments)
                            VALUES ($1, $2, $3, $4, $5)
                            RETURNING id, channel_id, user_id, content, attachments, created_at, updated_at
                            "#,
                        )
                        .bind(message_id)
                        .bind(channel_id)
                        .bind(user_id)
                        .bind(&content)
                        .bind(&payload.attachments)
                        .fetch_one(&state_clone.db)
                        .await {
                            let _ = tx.send(db_msg);
                        }
                    }
                }
            } else if let WsMessage::Close(_) = msg {
                break;
            }
        }
    });

    tokio::select! {
        _ = (&mut send_task) => recv_task.abort(),
        _ = (&mut recv_task) => send_task.abort(),
    };
}
