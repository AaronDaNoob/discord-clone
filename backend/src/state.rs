use sqlx::PgPool;
use std::sync::Arc;
use tokio::sync::broadcast;
use std::collections::HashMap;
use tokio::sync::Mutex;
use crate::config::Config;
use crate::models::Message;
use uuid::Uuid;

#[derive(Clone)]
pub struct AppState {
    pub db: PgPool,
    pub config: Config,
    pub channel_broadcasts: Arc<Mutex<HashMap<Uuid, broadcast::Sender<Message>>>>,
}

impl AppState {
    pub fn new(db: PgPool, config: Config) -> Self {
        AppState {
            db,
            config,
            channel_broadcasts: Arc::new(Mutex::new(HashMap::new())),
        }
    }

    pub async fn get_broadcast_sender(&self, channel_id: Uuid) -> broadcast::Sender<Message> {
        let mut map = self.channel_broadcasts.lock().await;
        if let Some(sender) = map.get(&channel_id) {
            sender.clone()
        } else {
            let (tx, _rx) = broadcast::channel(100);
            map.insert(channel_id, tx.clone());
            tx
        }
    }
}
