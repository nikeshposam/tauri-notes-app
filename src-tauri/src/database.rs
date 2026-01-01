use sea_orm::{Database, DatabaseConnection};
use std::fs;
use tauri::{AppHandle, Manager};

pub async fn connect_db(app: &AppHandle) -> DatabaseConnection {
    let app_dir = app
        .path()
        .app_data_dir()
        .expect("Failed to get app data dir");

    fs::create_dir_all(&app_dir).expect("Failed to create app data directory");

    let db_path = app_dir.join("notes.db");

    let db_url = format!("sqlite://{}?mode=rwc", db_path.display());
    Database::connect(&db_url)
        .await
        .expect("Failed to connect to database")
}
