use crate::models::notes;
use chrono::Utc;
use sea_orm::ActiveValue::Set;
use sea_orm::{DatabaseConnection, EntityTrait, QueryOrder};
use tauri::State;

#[tauri::command]
pub async fn create_note(
    db: State<'_, DatabaseConnection>,
    title: String,
    description: String,
) -> Result<(), String> {
    let note = notes::ActiveModel {
        title: Set(title),
        description: Set(description),
        created_at: Set(Utc::now()),
        ..Default::default()
    };

    notes::Entity::insert(note)
        .exec(db.inner())
        .await
        .map_err(|e| e.to_string())?;

    Ok(())
}

#[tauri::command]
pub async fn get_notes(db: State<'_, DatabaseConnection>) -> Result<Vec<notes::Model>, String> {
    notes::Entity::find()
        .order_by_asc(notes::Column::CreatedAt)
        .all(db.inner())
        .await
        .map_err(|e| e.to_string())
}
