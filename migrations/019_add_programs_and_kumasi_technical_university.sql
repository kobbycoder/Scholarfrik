-- =====================================================
-- Migration 019: Add New Programs and Kumasi Technical University
-- Description: Adds new academic programs and Kumasi Technical University
-- =====================================================

-- =====================================================
-- STEP 1: Add New Programs
-- =====================================================
INSERT INTO programs (name, category, description, is_active) VALUES
    ('Geography', 'STEM', 'Geography and Geographic Information Systems', TRUE),
    ('Social Work', 'Social Sciences', 'Social Work and Community Development', TRUE),
    ('Gender and Cultural Studies', 'Arts', 'Gender Studies and Cultural Analysis', TRUE),
    ('Philosophy', 'Arts', 'Philosophy and Ethics', TRUE),
    ('African Studies', 'Arts', 'African Studies and Africana Studies', TRUE),
    ('Nutrition and Dietetics', 'Health', 'Nutrition, Dietetics, and Food Science', TRUE),
    ('Data Science and Analytics', 'STEM', 'Data Science, Analytics, and Business Intelligence', TRUE),
    ('Religious Studies', 'Arts', 'Religious Studies and Theology', TRUE),
    ('Geology', 'STEM', 'Geology and Earth Sciences', TRUE),
    ('Environmental Science', 'STEM', 'Environmental Science and Sustainability', TRUE),
    ('Finance', 'Business', 'Finance and Financial Management', TRUE),
    ('Banking', 'Business', 'Banking and Financial Services', TRUE),
    ('Supply Chain and Logistics', 'Business', 'Supply Chain Management and Logistics', TRUE),
    ('Aviation Studies', 'STEM', 'Aviation and Aerospace Studies', TRUE),
    ('Sports Science and Physical Education', 'Health', 'Sports Science, Physical Education, and Exercise Science', TRUE),
    ('Theology', 'Arts', 'Theology and Religious Studies', TRUE)
ON CONFLICT (name) DO NOTHING;

-- =====================================================
-- STEP 2: Add Required Cities (Ghana)
-- Note: Some cities may already exist from seed data (Accra, Kumasi, Tamale, Cape Coast, Ho, Sunyani)
-- =====================================================
INSERT INTO cities (name, country_id, is_active)
SELECT 'Kumasi', id, TRUE FROM countries WHERE code = 'GH'
ON CONFLICT (name, country_id) DO NOTHING;

INSERT INTO cities (name, country_id, is_active)
SELECT 'Bolgatanga', id, TRUE FROM countries WHERE code = 'GH'
ON CONFLICT (name, country_id) DO NOTHING;

INSERT INTO cities (name, country_id, is_active)
SELECT 'Koforidua', id, TRUE FROM countries WHERE code = 'GH'
ON CONFLICT (name, country_id) DO NOTHING;

INSERT INTO cities (name, country_id, is_active)
SELECT 'Takoradi', id, TRUE FROM countries WHERE code = 'GH'
ON CONFLICT (name, country_id) DO NOTHING;

INSERT INTO cities (name, country_id, is_active)
SELECT 'Wa', id, TRUE FROM countries WHERE code = 'GH'
ON CONFLICT (name, country_id) DO NOTHING;

INSERT INTO cities (name, country_id, is_active)
SELECT 'Navrongo', id, TRUE FROM countries WHERE code = 'GH'
ON CONFLICT (name, country_id) DO NOTHING;

INSERT INTO cities (name, country_id, is_active)
SELECT 'Somanya', id, TRUE FROM countries WHERE code = 'GH'
ON CONFLICT (name, country_id) DO NOTHING;

INSERT INTO cities (name, country_id, is_active)
SELECT 'Nkoranza', id, TRUE FROM countries WHERE code = 'GH'
ON CONFLICT (name, country_id) DO NOTHING;

INSERT INTO cities (name, country_id, is_active)
SELECT 'Fiapre', id, TRUE FROM countries WHERE code = 'GH'
ON CONFLICT (name, country_id) DO NOTHING;

INSERT INTO cities (name, country_id, is_active)
SELECT 'Abetifi', id, TRUE FROM countries WHERE code = 'GH'
ON CONFLICT (name, country_id) DO NOTHING;

-- =====================================================
-- STEP 3: Add All Universities
-- =====================================================

-- Kumasi Technical University
INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'Kumasi Technical University',
    'KsTU',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Kumasi'
ON CONFLICT (name) DO NOTHING;

-- Central University
INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'Central University',
    'CUG',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Accra'
ON CONFLICT (name) DO NOTHING;

-- Garden City University
INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'Garden City University',
    'GCU',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Kumasi'
ON CONFLICT (name) DO NOTHING;

-- Valley View University
INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'Valley View University',
    'VVU',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Accra'
ON CONFLICT (name) DO NOTHING;

-- Academic City University College
INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'Academic City University College',
    'ACITY',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Accra'
ON CONFLICT (name) DO NOTHING;

-- CK Tedam University for Technology and Applied Sciences
INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'CK Tedam University for Technology and Applied Sciences',
    'CKT-UTAS',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Navrongo'
ON CONFLICT (name) DO NOTHING;

-- Simon Diedong Dombo University for Business and Integrated Development Studies
INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'Simon Diedong Dombo University for Business and Integrated Development Studies',
    'SDD-UBIDS',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Wa'
ON CONFLICT (name) DO NOTHING;

-- Akenten Appiah Menkah University of Skills Training and Entrepreneurial Development
INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'Akenten Appiah Menkah University of Skills Training and Entrepreneurial Development',
    'AAMUSTED',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Kumasi'
ON CONFLICT (name) DO NOTHING;

-- University of Environment and Sustainable Development
INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'University of Environment and Sustainable Development',
    'UESD',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Somanya'
ON CONFLICT (name) DO NOTHING;

-- Bolgatanga Technical University
INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'Bolgatanga Technical University',
    'BolTU',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Bolgatanga'
ON CONFLICT (name) DO NOTHING;

-- Cape Coast Technical University
INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'Cape Coast Technical University',
    'CCTU',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Cape Coast'
ON CONFLICT (name) DO NOTHING;

-- Koforidua Technical University
INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'Koforidua Technical University',
    'KTU',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Koforidua'
ON CONFLICT (name) DO NOTHING;

-- Tamale Technical University
INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'Tamale Technical University',
    'TaTU',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Tamale'
ON CONFLICT (name) DO NOTHING;

-- Ho Technical University
INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'Ho Technical University',
    'HTU',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Ho'
ON CONFLICT (name) DO NOTHING;

-- Takoradi Technical University
INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'Takoradi Technical University',
    'TaTU',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Takoradi'
ON CONFLICT (name) DO NOTHING;

-- Sunyani Technical University
INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'Sunyani Technical University',
    'STU',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Sunyani'
ON CONFLICT (name) DO NOTHING;

-- Wa Technical University
INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'Wa Technical University',
    'WTU',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Wa'
ON CONFLICT (name) DO NOTHING;

-- Ghana Institute of Journalism
INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'Ghana Institute of Journalism',
    'GIJ',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Accra'
ON CONFLICT (name) DO NOTHING;

-- Ghana Institute of Languages
INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'Ghana Institute of Languages',
    'GIL',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Accra'
ON CONFLICT (name) DO NOTHING;

-- KAAF University
INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'KAAF University',
    'KAAF',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Accra'
ON CONFLICT (name) DO NOTHING;

-- Open University of West Africa
INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'Open University of West Africa',
    'OUWA',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Accra'
ON CONFLICT (name) DO NOTHING;

-- Pentecost University
INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'Pentecost University',
    'PU',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Accra'
ON CONFLICT (name) DO NOTHING;

-- All Nations University
INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'All Nations University',
    'ANU',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Koforidua'
ON CONFLICT (name) DO NOTHING;

-- Ensign Global University
INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'Ensign Global University',
    'EGU',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Koforidua'
ON CONFLICT (name) DO NOTHING;

-- African University College of Communications
INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'African University College of Communications',
    'AUCC',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Accra'
ON CONFLICT (name) DO NOTHING;

-- Anglican University College of Technology
INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'Anglican University College of Technology',
    'ANG-UCT',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Nkoranza'
ON CONFLICT (name) DO NOTHING;

-- University College of Design and Technology
INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'University College of Design and Technology',
    'UCDT',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Accra'
ON CONFLICT (name) DO NOTHING;

-- Catholic University College of Ghana
INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'Catholic University College of Ghana',
    'CUCG',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Fiapre'
ON CONFLICT (name) DO NOTHING;

-- Knutsford University College
INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'Knutsford University College',
    'KUC',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Accra'
ON CONFLICT (name) DO NOTHING;

-- Lancaster University Ghana
INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'Lancaster University Ghana',
    'LUG',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Accra'
ON CONFLICT (name) DO NOTHING;

-- Presbyterian University College
INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'Presbyterian University College',
    'PUC',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Abetifi'
ON CONFLICT (name) DO NOTHING;

-- Wisconsin International University College
INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'Wisconsin International University College',
    'WIUC',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Accra'
ON CONFLICT (name) DO NOTHING;

-- BlueCrest College
INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'BlueCrest College',
    'BCC',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Accra'
ON CONFLICT (name) DO NOTHING;

