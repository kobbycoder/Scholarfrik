-- =====================================================
-- Migration 005: Seed Lookup Data
-- Description: Seeds initial data for lookup tables
-- =====================================================

-- =====================================================
-- Seed Countries (Starting with Ghana and major African countries)
-- =====================================================
INSERT INTO countries (name, code, is_active) VALUES
    ('Ghana', 'GH', TRUE),
    ('Nigeria', 'NG', TRUE),
    ('South Africa', 'ZA', TRUE),
    ('Kenya', 'KE', TRUE),
    ('Egypt', 'EG', TRUE),
    ('Ethiopia', 'ET', TRUE),
    ('Tanzania', 'TZ', TRUE),
    ('Uganda', 'UG', TRUE),
    ('Morocco', 'MA', TRUE),
    ('Algeria', 'DZ', TRUE)
ON CONFLICT (code) DO NOTHING;

-- =====================================================
-- Seed Cities (Major cities in Ghana and other African countries)
-- =====================================================
-- Ghana Cities
INSERT INTO cities (name, country_id, is_active)
SELECT 'Accra', id, TRUE FROM countries WHERE code = 'GH'
ON CONFLICT (name, country_id) DO NOTHING;

INSERT INTO cities (name, country_id, is_active)
SELECT 'Kumasi', id, TRUE FROM countries WHERE code = 'GH'
ON CONFLICT (name, country_id) DO NOTHING;

INSERT INTO cities (name, country_id, is_active)
SELECT 'Tamale', id, TRUE FROM countries WHERE code = 'GH'
ON CONFLICT (name, country_id) DO NOTHING;

INSERT INTO cities (name, country_id, is_active)
SELECT 'Takoradi', id, TRUE FROM countries WHERE code = 'GH'
ON CONFLICT (name, country_id) DO NOTHING;

INSERT INTO cities (name, country_id, is_active)
SELECT 'Cape Coast', id, TRUE FROM countries WHERE code = 'GH'
ON CONFLICT (name, country_id) DO NOTHING;

-- Nigeria Cities
INSERT INTO cities (name, country_id, is_active)
SELECT 'Lagos', id, TRUE FROM countries WHERE code = 'NG'
ON CONFLICT (name, country_id) DO NOTHING;

INSERT INTO cities (name, country_id, is_active)
SELECT 'Abuja', id, TRUE FROM countries WHERE code = 'NG'
ON CONFLICT (name, country_id) DO NOTHING;

INSERT INTO cities (name, country_id, is_active)
SELECT 'Ibadan', id, TRUE FROM countries WHERE code = 'NG'
ON CONFLICT (name, country_id) DO NOTHING;

-- South Africa Cities
INSERT INTO cities (name, country_id, is_active)
SELECT 'Cape Town', id, TRUE FROM countries WHERE code = 'ZA'
ON CONFLICT (name, country_id) DO NOTHING;

INSERT INTO cities (name, country_id, is_active)
SELECT 'Johannesburg', id, TRUE FROM countries WHERE code = 'ZA'
ON CONFLICT (name, country_id) DO NOTHING;

INSERT INTO cities (name, country_id, is_active)
SELECT 'Pretoria', id, TRUE FROM countries WHERE code = 'ZA'
ON CONFLICT (name, country_id) DO NOTHING;

-- Kenya Cities
INSERT INTO cities (name, country_id, is_active)
SELECT 'Nairobi', id, TRUE FROM countries WHERE code = 'KE'
ON CONFLICT (name, country_id) DO NOTHING;

INSERT INTO cities (name, country_id, is_active)
SELECT 'Mombasa', id, TRUE FROM countries WHERE code = 'KE'
ON CONFLICT (name, country_id) DO NOTHING;

-- =====================================================
-- Seed Universities (Top 5 Ghana Universities)
-- =====================================================
INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'University of Ghana',
    'UG',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Accra'
ON CONFLICT (name) DO NOTHING;

INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'Kwame Nkrumah University of Science and Technology',
    'KNUST',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Kumasi'
ON CONFLICT (name) DO NOTHING;

INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'University of Cape Coast',
    'UCC',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Cape Coast'
ON CONFLICT (name) DO NOTHING;

INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'University for Development Studies',
    'UDS',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Tamale'
ON CONFLICT (name) DO NOTHING;

INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'Ashesi University',
    'AU',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Accra'
ON CONFLICT (name) DO NOTHING;

-- =====================================================
-- Seed Programs (Common Academic Programs)
-- =====================================================
INSERT INTO programs (name, category, description, is_active) VALUES
    ('Computer Science', 'STEM', 'Computer Science and Information Technology', TRUE),
    ('Medicine', 'Health', 'Medical and Health Sciences', TRUE),
    ('Engineering', 'STEM', 'Engineering disciplines', TRUE),
    ('Business Administration', 'Business', 'Business and Management Studies', TRUE),
    ('Law', 'Social Sciences', 'Legal Studies', TRUE),
    ('Agriculture', 'STEM', 'Agricultural Sciences', TRUE),
    ('Education', 'Social Sciences', 'Education and Teaching', TRUE),
    ('Nursing', 'Health', 'Nursing and Healthcare', TRUE),
    ('Architecture', 'STEM', 'Architecture and Design', TRUE),
    ('Psychology', 'Social Sciences', 'Psychology and Behavioral Sciences', TRUE),
    ('Economics', 'Social Sciences', 'Economics and Finance', TRUE),
    ('Political Science', 'Social Sciences', 'Political Science and International Relations', TRUE),
    ('Mathematics', 'STEM', 'Mathematics and Statistics', TRUE),
    ('Physics', 'STEM', 'Physics and Physical Sciences', TRUE),
    ('Chemistry', 'STEM', 'Chemistry and Chemical Sciences', TRUE),
    ('Biology', 'STEM', 'Biological Sciences', TRUE),
    ('Accounting', 'Business', 'Accounting and Finance', TRUE),
    ('Marketing', 'Business', 'Marketing and Communications', TRUE),
    ('Journalism', 'Arts', 'Journalism and Media Studies', TRUE),
    ('Art and Design', 'Arts', 'Fine Arts and Design', TRUE),
    ('Sociology', 'Social Sciences', 'Sociology and Social Work', TRUE),
    ('History', 'Arts', 'History and Cultural Studies', TRUE),
    ('Languages', 'Arts', 'Language and Literature Studies', TRUE),
    ('Public Health', 'Health', 'Public Health and Epidemiology', TRUE),
    ('Pharmacy', 'Health', 'Pharmaceutical Sciences', TRUE)
ON CONFLICT (name) DO NOTHING;

-- =====================================================
-- Seed Academic Years
-- =====================================================
INSERT INTO academic_years (name, level, order_sequence, is_active) VALUES
    ('1st Year', 'undergraduate', 1, TRUE),
    ('2nd Year', 'undergraduate', 2, TRUE),
    ('3rd Year', 'undergraduate', 3, TRUE),
    ('4th Year', 'undergraduate', 4, TRUE),
    ('5th Year', 'undergraduate', 5, TRUE),
    ('Graduate Student', 'graduate', 6, TRUE),
    ('PhD Student', 'phd', 7, TRUE),
    ('Postgraduate', 'graduate', 8, TRUE)
ON CONFLICT (name) DO NOTHING;

-- =====================================================
-- Seed Achievement Types
-- =====================================================
INSERT INTO achievement_types (name, description, is_active) VALUES
    ('Scholarship', 'Academic scholarships and financial awards', TRUE),
    ('Award', 'Academic awards and honors', TRUE),
    ('Honor', 'Honors and recognition', TRUE),
    ('Grant', 'Research grants and funding', TRUE),
    ('Leadership', 'Leadership roles and positions', TRUE),
    ('Volunteer', 'Volunteer work and community service', TRUE),
    ('Internship', 'Internships and work experience', TRUE),
    ('Work', 'Work experience and employment', TRUE),
    ('Publication', 'Research publications and papers', TRUE),
    ('Certification', 'Professional certifications', TRUE)
ON CONFLICT (name) DO NOTHING;

-- =====================================================
-- Seed Networking Goal Types (All 15 predefined goals)
-- =====================================================
INSERT INTO networking_goal_types (name, description, order_sequence, is_active) VALUES
    ('Form/Join Study Groups', 'Connect with peers for collaborative studying', 1, TRUE),
    ('Collaborate on Research/Projects', 'Find research partners and collaborators', 2, TRUE),
    ('Answer/Ask Subject Questions', 'Academic Q&A and knowledge sharing', 3, TRUE),
    ('Share Educational Resources', 'Exchange study materials and resources', 4, TRUE),
    ('Course-specific Insights', 'Get insights about specific courses', 5, TRUE),
    ('Mentorship (Find/Provide)', 'Seek or provide mentorship opportunities', 6, TRUE),
    ('Career Pathway Discussions', 'Discuss career paths and opportunities', 7, TRUE),
    ('Academic Clubs/Organizations', 'Join academic and professional clubs', 8, TRUE),
    ('Extracurricular Collaboration', 'Collaborate on extracurricular activities', 9, TRUE),
    ('Peer Review/Feedback', 'Exchange academic feedback and reviews', 10, TRUE),
    ('Professional Networking', 'Build professional connections', 11, TRUE),
    ('Study Tips Exchange', 'Share and learn study strategies', 12, TRUE),
    ('Academic Debates', 'Engage in academic discussions and debates', 13, TRUE),
    ('Cultural Perspectives', 'Share cultural insights and experiences', 14, TRUE),
    ('Achievement Tracking', 'Track and celebrate academic achievements', 15, TRUE)
ON CONFLICT (name) DO NOTHING;


