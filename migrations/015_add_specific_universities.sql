-- =====================================================
-- Migration 015: Add Specific Universities
-- Description: Adds Bowling Green State University (USA) and additional Ghana universities
-- =====================================================

-- =====================================================
-- STEP 1: Add USA Country (if not exists)
-- =====================================================
INSERT INTO countries (name, code, is_active) VALUES
    ('United States', 'US', TRUE)
ON CONFLICT (code) DO NOTHING;

-- =====================================================
-- STEP 2: Add Required Cities
-- =====================================================

-- Add Bowling Green, Ohio (USA)
INSERT INTO cities (name, country_id, is_active)
SELECT 'Bowling Green', id, TRUE FROM countries WHERE code = 'US'
ON CONFLICT (name, country_id) DO NOTHING;

-- Add Ho (Ghana) - for University of Health and Allied Sciences
INSERT INTO cities (name, country_id, is_active)
SELECT 'Ho', id, TRUE FROM countries WHERE code = 'GH'
ON CONFLICT (name, country_id) DO NOTHING;

-- Add Sunyani (Ghana) - for University of Energy and Natural Resources
INSERT INTO cities (name, country_id, is_active)
SELECT 'Sunyani', id, TRUE FROM countries WHERE code = 'GH'
ON CONFLICT (name, country_id) DO NOTHING;

-- =====================================================
-- STEP 3: Add Universities
-- =====================================================

-- Bowling Green State University (USA)
INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'Bowling Green State University',
    'BGSU',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'US' AND ct.name = 'Bowling Green'
ON CONFLICT (name) DO NOTHING;

-- University of Energy and Natural Resources (Ghana) - Sunyani
INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'University of Energy and Natural Resources',
    'UENR',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Sunyani'
ON CONFLICT (name) DO NOTHING;

-- University of Health and Allied Sciences (Ghana) - Ho
INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'University of Health and Allied Sciences',
    'UHAS',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Ho'
ON CONFLICT (name) DO NOTHING;

-- Accra Technical University (Ghana) - Accra
INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'Accra Technical University',
    'ATU',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Accra'
ON CONFLICT (name) DO NOTHING;

-- University of Professional Studies (Ghana) - Accra
INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'University of Professional Studies',
    'UPSA',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Accra'
ON CONFLICT (name) DO NOTHING;

