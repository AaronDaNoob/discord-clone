use axum::{
    extract::{Path, State},
    http::StatusCode,
    response::IntoResponse,
    Json,
};
use uuid::Uuid;

use crate::{
    auth::Claims,
    models::{Message, SendMessageRequest},
    state::AppState,
};

pub async fn list_messages(
    State(state): State<AppState>,
    claims: Claims,
    Path(channel_id): Path<Uuid>,
) -> impl IntoResponse {
    // Verify server membership via channel
    let server_id = match sqlx::query_scalar::<_, Uuid>(
        r#"SELECT server_id FROM channels WHERE id = $1"#,
    )
    .bind(channel_id)
    .fetch_optional(&state.db)
    .await
    {
        Ok(Some(sid)) => sid,
        _ => {
            return (
                StatusCode::NOT_FOUND,
                Json(serde_json::json!({ "error": "Channel not found" })),
            )
                .into_response()
        }
    };

    let is_member = match sqlx::query_scalar::<_, bool>(
        r#"SELECT EXISTS(SELECT 1 FROM server_members WHERE server_id = $1 AND user_id = $2)"#,
    )
    .bind(server_id)
    .bind(claims.sub)
    .fetch_one(&state.db)
    .await
    {
        Ok(m) => m,
        Err(_) => false,
    };

    if !is_member {
        return (
            StatusCode::FORBIDDEN,
            Json(serde_json::json!({ "error": "Not a member of this server" })),
        )
            .into_response();
    }

    let messages = match sqlx::query_as::<_, Message>(
        r#"
        SELECT id, channel_id, user_id, content, attachments, created_at, updated_at
        FROM messages
        WHERE channel_id = $1
        ORDER BY created_at ASC
        LIMIT 100
        "#,
    )
    .bind(channel_id)
    .fetch_all(&state.db)
    .await
    {
        Ok(m) => m,
        Err(_) => vec![],
    };

    (StatusCode::OK, Json(messages)).into_response()
}

pub async fn send_message(
    State(state): State<AppState>,
    claims: Claims,
    Path(channel_id): Path<Uuid>,
    Json(payload): Json<SendMessageRequest>,
) -> impl IntoResponse {
    let server_id = match sqlx::query_scalar::<_, Uuid>(
        r#"SELECT server_id FROM channels WHERE id = $1"#,
    )
    .bind(channel_id)
    .fetch_optional(&state.db)
    .await
    {
        Ok(Some(sid)) => sid,
        _ => {
            return (
                StatusCode::NOT_FOUND,
                Json(serde_json::json!({ "error": "Channel not found" })),
            )
                .into_response()
        }
    };

    let is_member = match sqlx::query_scalar::<_, bool>(
        r#"SELECT EXISTS(SELECT 1 FROM server_members WHERE server_id = $1 AND user_id = $2)"#,
    )
    .bind(server_id)
    .bind(claims.sub)
    .fetch_one(&state.db)
    .await
    {
        Ok(m) => m,
        Err(_) => false,
    };

    if !is_member {
        return (
            StatusCode::FORBIDDEN,
            Json(serde_json::json!({ "error": "Not a member of this server" })),
        )
            .into_response();
    }

    let message_id = Uuid::new_v4();
    let message = match sqlx::query_as::<_, Message>(
        r#"
        INSERT INTO messages (id, channel_id, user_id, content, attachments)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING id, channel_id, user_id, content, attachments, created_at, updated_at
        "#,
    )
    .bind(message_id)
    .bind(channel_id)
    .bind(claims.sub)
    .bind(&payload.content)
    .bind(&payload.attachments)
    .fetch_one(&state.db)
    .await
    {
        Ok(m) => m,
        Err(e) => {
            return (
                StatusCode::INTERNAL_SERVER_ERROR,
                Json(serde_json::json!({ "error": format!("Failed to send message: {}", e) })),
            )
                .into_response()
        }
    };

    // Broadcast message via WebSocket
    let tx = state.get_broadcast_sender(channel_id).await;
    let _ = tx.send(message.clone());

    (StatusCode::CREATED, Json(message)).into_response()
}
