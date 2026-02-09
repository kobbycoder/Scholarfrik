-- =====================================================
-- Migration 020: Events & Configurable Registration Forms
-- Description: Events table (partner-portal receiver), form field config, registrations
-- Dependencies: 002_create_core_tables.sql (users)
-- Partner portal posts events here; this portal displays and collects registrations.
-- =====================================================

-- =====================================================
-- Events Table
-- Synced from partner portal; banner (wide) and flyer (tall) are separate
-- =====================================================
CREATE TABLE IF NOT EXISTS events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    external_id VARCHAR(255),                    -- Partner portal event id (for sync/dedup)
    title VARCHAR(500) NOT NULL,
    slug VARCHAR(500),                           -- Optional URL slug
    description TEXT,
    city VARCHAR(200),
    venue VARCHAR(500),
    venue_details TEXT,
    event_date DATE NOT NULL,
    start_time TIME,
    end_time TIME,
    timezone VARCHAR(100) DEFAULT 'UTC',
    audience_tags TEXT[],                        -- e.g. ['Graduate', 'Engineering', 'Research']
    banner_image_url VARCHAR(1000),             -- Wide image (width > height)
    flyer_image_url VARCHAR(1000),              -- Flyer (below description)
    registration_opens_at TIMESTAMP WITH TIME ZONE,
    registration_closes_at TIMESTAMP WITH TIME ZONE,
    max_attendees INTEGER,
    is_online BOOLEAN DEFAULT FALSE,
    is_published BOOLEAN DEFAULT TRUE,
    published_at TIMESTAMP WITH TIME ZONE,
    source_portal VARCHAR(100),                  -- e.g. 'partner_portal'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_events_event_date ON events(event_date DESC);
CREATE INDEX idx_events_published ON events(is_published) WHERE is_published = TRUE;
CREATE INDEX idx_events_external_id ON events(external_id) WHERE external_id IS NOT NULL;
CREATE INDEX idx_events_created_at ON events(created_at DESC);

-- =====================================================
-- Event Registration Form Fields (backend-driven config)
-- Field types: input, radio, select, textarea; required flag per field
-- =====================================================
CREATE TABLE IF NOT EXISTS event_registration_form_fields (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
    sort_order INTEGER NOT NULL DEFAULT 0,
    field_key VARCHAR(100) NOT NULL,             -- e.g. 'full_name', 'email', 'affiliation'
    label VARCHAR(255) NOT NULL,
    field_type VARCHAR(30) NOT NULL CHECK (field_type IN ('input', 'radio', 'select', 'textarea')),
    placeholder VARCHAR(255),
    is_required BOOLEAN DEFAULT TRUE,
    options JSONB,                               -- For radio/select: [{ "value": "x", "label": "X" }]
    validation_pattern VARCHAR(500),            -- Optional regex
    help_text TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(event_id, field_key)
);

CREATE INDEX idx_event_form_fields_event_id ON event_registration_form_fields(event_id);

-- =====================================================
-- Event Registrations (submissions)
-- One row per user per event; answers stored as JSONB
-- =====================================================
CREATE TABLE IF NOT EXISTS event_registrations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,  -- Null if anonymous/guest
    email VARCHAR(255),                          -- Required for guest or backup
    form_data JSONB NOT NULL DEFAULT '{}',      -- { "field_key": "value", ... }
    status VARCHAR(50) DEFAULT 'registered' CHECK (status IN ('registered', 'cancelled', 'waitlist', 'attended')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- One registration per logged-in user per event; guests can have multiple (different emails)
CREATE UNIQUE INDEX idx_event_registrations_event_user ON event_registrations(event_id, user_id) WHERE user_id IS NOT NULL;
CREATE INDEX idx_event_registrations_event_id ON event_registrations(event_id);
CREATE INDEX idx_event_registrations_user_id ON event_registrations(user_id);
