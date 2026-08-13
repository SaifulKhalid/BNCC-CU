-- Migration: 0002_extend_wings.sql
-- Extend wings table with dynamic content fields

ALTER TABLE wings ADD COLUMN role_summary TEXT;
ALTER TABLE wings ADD COLUMN service_type TEXT;
ALTER TABLE wings ADD COLUMN parent_coverage TEXT;
ALTER TABLE wings ADD COLUMN established_info TEXT;
ALTER TABLE wings ADD COLUMN facebook_url TEXT;
ALTER TABLE wings ADD COLUMN facebook_display TEXT;
ALTER TABLE wings ADD COLUMN followers_count TEXT;
