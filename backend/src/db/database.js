import fs from "node:fs/promises";
import path from "node:path";
import sqlite3 from "sqlite3";
import { open } from "sqlite";

const DEFAULT_DB_FILE = process.env.DB_FILE || "./data/events.sqlite";

async function ensureDatabaseDirectory(filename) {
  if (filename === ":memory:") {
    return;
  }

  const directory = path.dirname(filename);
  await fs.mkdir(directory, { recursive: true });
}

export async function openDatabase(filename = DEFAULT_DB_FILE) {
  await ensureDatabaseDirectory(filename);

  const db = await open({
    filename,
    driver: sqlite3.Database
  });

  await db.exec("PRAGMA foreign_keys = ON;");
  await initializeSchema(db);

  return db;
}

export async function initializeSchema(db) {
  await db.exec(`
    CREATE TABLE IF NOT EXISTS events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      location TEXT NOT NULL,
      eventDate TEXT NOT NULL,
      capacity INTEGER NOT NULL CHECK (capacity > 0),
      createdAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updatedAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS participants (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      eventId INTEGER NOT NULL,
      fullName TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      registeredAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(eventId, email),
      FOREIGN KEY (eventId) REFERENCES events(id) ON DELETE CASCADE
    );

    CREATE TRIGGER IF NOT EXISTS update_events_timestamp
    AFTER UPDATE ON events
    FOR EACH ROW
    BEGIN
      UPDATE events SET updatedAt = CURRENT_TIMESTAMP WHERE id = OLD.id;
    END;
  `);
}
