-- =====================================================
-- Migration 018: Update Academic Years to Academic Levels
-- Description: Adds new academic level options (Bachelor's certificate, Masters certificate, PhD holder)
-- Dependencies: 001_create_lookup_tables.sql (academic_years table), 005_seed_lookup_data.sql
-- =====================================================

-- Add new academic level options
INSERT INTO academic_years (name, level, order_sequence, is_active) VALUES
    ('Bachelor''s certificate', 'undergraduate', 9, TRUE),
    ('Masters certificate', 'graduate', 10, TRUE),
    ('PhD holder', 'phd', 11, TRUE)
ON CONFLICT (name) DO NOTHING;

-- Comments
COMMENT ON TABLE academic_years IS 'Academic levels/years table - contains both year-based (e.g., 1st Year) and certificate-based (e.g., Bachelor''s certificate) options';

