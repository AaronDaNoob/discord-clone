use axum::{
    extract::{Path, State},
    http::StatusCode,
    response::IntoResponse,
    Json,
};
use uuid::Uuid;

use crate::{
    auth::Claims,
    models::{Channel, CreateChannelRequest, CreateServerRequest, Server},
    state::AppState,
};

pub async fn create_server(
    State(state): State<AppState>,
    claims: Claims,
    Json(payload): Json<CreateServerRequest>,
) -> impl IntoResponse {
    let server_id = Uuid::new_v4();
    let mut tx = match state.db.begin().await {
        Ok(tx) => tx,
        Err(_) => {
            return (
                StatusCode::INTERNAL_SERVER_ERROR,
                Json(serde_json::json!({ "error": "Database error" })),
            )
                .into_response()
        }
    };

    let server_result = sqlx::query_as::<_, Server>(
        r#"
        INSERT INTO servers (id, name, icon_url, owner_id)
        VALUES ($1, $2, $3, $4)
        RETURNING id, name, icon_url, owner_id, created_at
        "#,
    )
    .bind(server_id)
    .bind(&payload.name)
    .bind(&payload.icon_url)
    .bind(claims.sub)
    .fetch_one(&mut *tx)
    .await;

    let server = match server_result {
        Ok(s) => s,
        Err(e) => {
            return (
                StatusCode::INTERNAL_SERVER_ERROR,
                Json(serde_json::json!({ "error": format!("Failed to create server: {}", e) })),
            )
                .into_response()
        }
    };

    // Add owner as member
    if let Err(_) = sqlx::query(
        r#"
        INSERT INTO server_members (server_id, user_id, role)
        VALUES ($1, $2, 'owner')
        "#,
    )
    .bind(server_id)
    .bind(claims.sub)
    .execute(&mut *tx)
    .await
    {
        return (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": "Failed to add owner to server members" })),
        )
            .into_response();
    }

    // Create default #general channel
    let channel_id = Uuid::new_v4();
    if let Err(_) = sqlx::query(
        r#"
        INSERT INTO channels (id, server_id, name, channel_type, topic)
        VALUES ($1, $2, 'general', 'text', 'Default general chat channel')
        "#,
    )
    .bind(channel_id)
    .bind(server_id)
    .execute(&mut *tx)
    .await
    {
        return (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": "Failed to create default channel" })),
        )
            .into_response();
    }

    if let Err(_) = tx.commit().await {
        return (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "error": "Failed to commit transaction" })),
        )
            .into_response();
    }

    (StatusCode::CREATED, Json(server)).into_response()
}

pub async fn list_servers(
    State(state): State<AppState>,
    claims: Claims,
) -> impl IntoResponse {
    let servers = match sqlx::query_as::<_, Server>(
        r#"
        SELECT s.id, s.name, s.icon_url, s.owner_id, s.created_at
        FROM servers s
        JOIN server_members sm ON s.id = sm.server_id
        WHERE sm.user_id = $1
        ORDER BY s.created_at ASC
        "#,
    )
    .bind(claims.sub)
    .fetch_all(&state.db)
    .await
    {
        Ok(s) => s,
        Err(_) => {
            return (
                StatusCode::INTERNAL_SERVER_ERROR,
                Json(serde_json::json!({ "error": "Database error" })),
            )
                .into_response()
        }
    };

    (StatusCode::OK, Json(servers)).into_response()
}

pub async fn get_server_details(
    State(state): State<AppState>,
    claims: Claims,
    Path(server_id): Path<Uuid>,
) -> impl IntoResponse {
    // Verify membership
    let is_member = match sqlx::query_scalar::<_, bool>(
        r#"
        SELECT EXISTS(SELECT 1 FROM server_members WHERE server_id = $1 AND user_id = $2)
        "#,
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

    let server = match sqlx::query_as::<_, Server>(
        r#"SELECT id, name, icon_url, owner_id, created_at FROM servers WHERE id = $1"#,
    )
    .bind(server_id)
    .fetch_optional(&state.db)
    .await
    {
        Ok(Some(s)) => s,
        _ => {
            return (
                StatusCode::NOT_FOUND,
                Json(serde_json::json!({ "error": "Server not found" })),
            )
                .into_response()
        }
    };

    let channels = match sqlx::query_as::<_, Channel>(
        r#"SELECT id, server_id, name, channel_type, topic, created_at FROM channels WHERE server_id = $1 ORDER BY created_at ASC"#,
    )
    .bind(server_id)
    .fetch_all(&state.db)
    .await
    {
        Ok(c) => c,
        Err(_) => vec![],
    };

    (
        StatusCode::OK,
        Json(serde_json::json!({
            "server": server,
            "channels": channels
        })),
    )
        .into_response()
}

pub async fn create_channel(
    State(state): State<AppState>,
    claims: Claims,
    Path(server_id): Path<Uuid>,
    Json(payload): Json<CreateChannelRequest>,
) -> impl IntoResponse {
    // Verify user is owner or admin in server
    let role = match sqlx::query_scalar::<_, String>(
        r#"SELECT role FROM server_members WHERE server_id = $1 AND user_id = $2"#,
    )
    .bind(server_id)
    .bind(claims.sub)
    .fetch_optional(&state.db)
    .await
    {
        Ok(Some(r)) => r,
        _ => {
            return (
                StatusCode::FORBIDDEN,
                Json(serde_json::json!({ "error": "Unauthorized" })),
            )
                .into_response()
        }
    };

    if role != "owner" && role != "admin" {
        return (
            StatusCode::FORBIDDEN,
            Json(serde_json::json!({ "error": "Only admins or owners can create channels" })),
        )
            .into_response();
    }

    let channel_id = Uuid::new_v4();
    let channel_type = payload.channel_type.unwrap_or_else(|| "text".to_string());

    let channel = match sqlx::query_as::<_, Channel>(
        r#"
        INSERT INTO channels (id, server_id, name, channel_type, topic)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING id, server_id, name, channel_type, topic, created_at
        "#,
    )
    .bind(channel_id)
    .bind(server_id)
    .bind(&payload.name)
    .bind(&channel_type)
    .bind(&payload.topic)
    .fetch_one(&state.db)
    .await
    {
        Ok(c) => c,
        Err(e) => {
            return (
                StatusCode::INTERNAL_SERVER_ERROR,
                Json(serde_json::json!({ "error": format!("Failed to create channel: {}", e) })),
            )
                .into_response()
        }
    };

    (StatusCode::CREATED, Json(channel)).into_response()
}
