use axum::{
    extract::State,
    http::StatusCode,
    response::IntoResponse,
    Json,
};
use uuid::Uuid;

use crate::{
    auth::{create_jwt, hash_password, verify_password, Claims},
    models::{AuthResponse, LoginRequest, RegisterRequest, User, UserPublic},
    state::AppState,
};

pub async fn register(
    State(state): State<AppState>,
    Json(payload): Json<RegisterRequest>,
) -> impl IntoResponse {
    if payload.username.is_empty() || payload.email.is_empty() || payload.password.is_empty() {
        return (
            StatusCode::BAD_REQUEST,
            Json(serde_json::json!({ "error": "Missing required fields" })),
        )
            .into_response();
    }

    let password_hash = match hash_password(&payload.password) {
        Ok(h) => h,
        Err(_) => {
            return (
                StatusCode::INTERNAL_SERVER_ERROR,
                Json(serde_json::json!({ "error": "Failed to hash password" })),
            )
                .into_response()
        }
    };

    let user_id = Uuid::new_v4();
    let display_name = payload.display_name.clone().unwrap_or(payload.username.clone());

    let result = sqlx::query_as::<_, User>(
        r#"
        INSERT INTO users (id, username, email, password_hash, display_name, status)
        VALUES ($1, $2, $3, $4, $5, 'online')
        RETURNING id, username, email, password_hash, display_name, avatar_url, status, created_at
        "#,
    )
    .bind(user_id)
    .bind(&payload.username)
    .bind(&payload.email)
    .bind(&password_hash)
    .bind(&display_name)
    .fetch_one(&state.db)
    .await;

    let user = match result {
        Ok(u) => u,
        Err(e) => {
            return (
                StatusCode::CONFLICT,
                Json(serde_json::json!({ "error": format!("User already exists or database error: {}", e) })),
            )
                .into_response()
        }
    };

    let token = match create_jwt(user.id, &user.username, &state.config.jwt_secret) {
        Ok(t) => t,
        Err(_) => {
            return (
                StatusCode::INTERNAL_SERVER_ERROR,
                Json(serde_json::json!({ "error": "Failed to generate token" })),
            )
                .into_response()
        }
    };

    let response = AuthResponse {
        token,
        user: UserPublic::from(user),
    };

    (StatusCode::CREATED, Json(response)).into_response()
}

pub async fn login(
    State(state): State<AppState>,
    Json(payload): Json<LoginRequest>,
) -> impl IntoResponse {
    let user = match sqlx::query_as::<_, User>(
        r#"
        SELECT id, username, email, password_hash, display_name, avatar_url, status, created_at
        FROM users WHERE email = $1
        "#,
    )
    .bind(&payload.email)
    .fetch_optional(&state.db)
    .await
    {
        Ok(Some(u)) => u,
        Ok(None) => {
            return (
                StatusCode::UNAUTHORIZED,
                Json(serde_json::json!({ "error": "Invalid email or password" })),
            )
                .into_response()
        }
        Err(_) => {
            return (
                StatusCode::INTERNAL_SERVER_ERROR,
                Json(serde_json::json!({ "error": "Database error" })),
            )
                .into_response()
        }
    };

    if !verify_password(&payload.password, &user.password_hash) {
        return (
            StatusCode::UNAUTHORIZED,
            Json(serde_json::json!({ "error": "Invalid email or password" })),
        )
            .into_response();
    }

    let token = match create_jwt(user.id, &user.username, &state.config.jwt_secret) {
        Ok(t) => t,
        Err(_) => {
            return (
                StatusCode::INTERNAL_SERVER_ERROR,
                Json(serde_json::json!({ "error": "Failed to generate token" })),
            )
                .into_response()
        }
    };

    let response = AuthResponse {
        token,
        user: UserPublic::from(user),
    };

    (StatusCode::OK, Json(response)).into_response()
}

pub async fn get_me(
    State(state): State<AppState>,
    claims: Claims,
) -> impl IntoResponse {
    let user = match sqlx::query_as::<_, User>(
        r#"
        SELECT id, username, email, password_hash, display_name, avatar_url, status, created_at
        FROM users WHERE id = $1
        "#,
    )
    .bind(claims.sub)
    .fetch_optional(&state.db)
    .await
    {
        Ok(Some(u)) => u,
        Ok(None) => {
            return (
                StatusCode::NOT_FOUND,
                Json(serde_json::json!({ "error": "User not found" })),
            )
                .into_response()
        }
        Err(_) => {
            return (
                StatusCode::INTERNAL_SERVER_ERROR,
                Json(serde_json::json!({ "error": "Database error" })),
            )
                .into_response()
        }
    };

    (StatusCode::OK, Json(UserPublic::from(user))).into_response()
}
