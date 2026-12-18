use std::env;

#[derive(Clone)]
pub struct Config {
    pub database_url: String,
    pub jwt_secret: String,
    pub server_port: u16,
}

impl Config {
    pub fn from_env() -> Self {
        dotenvy::dotenv().ok();
        let database_url = env::var("DATABASE_URL")
            .unwrap_or_else(|_| "postgres://postgres:postgres@localhost:5432/discord_clone".to_string());
        let jwt_secret = env::var("JWT_SECRET")
            .unwrap_or_else(|_| "super_secret_discord_jwt_key_2026".to_string());
        let server_port = env::var("SERVER_PORT")
            .unwrap_or_else(|_| "8080".to_string())
            .parse()
            .unwrap_or(8080);

        Config {
            database_url,
            jwt_secret,
            server_port,
        }
    }
}
