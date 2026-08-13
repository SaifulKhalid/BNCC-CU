-- Migration: 0001_seed_wings.sql
-- Seed initial records for the three wings of BNCC CU

INSERT OR REPLACE INTO wings (id, name, unit_name, puo_name, puo_contact, badge_url, description)
VALUES 
  ('army', 'Army', 'Karnaphuli Regiment', NULL, NULL, NULL, NULL),
  ('navy', 'Navy', '52 BNCC Flotilla, Chattogram', NULL, NULL, NULL, NULL),
  ('air', 'Air', '57 BNCC Squadron, Chattogram', NULL, NULL, NULL, NULL);
