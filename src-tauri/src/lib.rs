mod commands;
mod database;
pub mod models;

use database::connect_db;
use sea_orm::DatabaseConnection;
use tauri::Manager;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .setup(|app| {
            tauri::async_runtime::block_on(async {
                let db: DatabaseConnection = connect_db(&app.handle()).await;
                app.manage(db)
            });
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            commands::notes::create_note,
            commands::notes::get_notes
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
