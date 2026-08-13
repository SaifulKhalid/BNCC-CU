-- Migration: 0000_initial_schema.sql
-- BNCC CU D1 Database Schema

CREATE TABLE IF NOT EXISTS wings (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  unit_name TEXT NOT NULL,
  puo_name TEXT,
  puo_contact TEXT,
  badge_url TEXT,
  description TEXT
);

CREATE TABLE IF NOT EXISTS events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  wing_id TEXT REFERENCES wings(id),
  title TEXT NOT NULL,
  description TEXT,
  event_date TEXT NOT NULL,
  location TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS notices (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  wing_id TEXT REFERENCES wings(id),
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  pinned INTEGER DEFAULT 0,
  published_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS gallery_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  wing_id TEXT REFERENCES wings(id),
  r2_key TEXT NOT NULL,
  caption TEXT,
  event_id INTEGER REFERENCES events(id),
  uploaded_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS applications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  wing_id TEXT NOT NULL REFERENCES wings(id),
  full_name TEXT NOT NULL,
  student_id TEXT NOT NULL,
  department TEXT NOT NULL,
  session TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  status TEXT DEFAULT 'pending',
  submitted_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS downloads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  wing_id TEXT REFERENCES wings(id),
  title TEXT NOT NULL,
  r2_key TEXT NOT NULL,
  category TEXT
);
