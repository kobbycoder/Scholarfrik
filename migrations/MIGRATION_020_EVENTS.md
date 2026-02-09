# Migration 020: Events & Registration

## Summary

- **File:** `020_create_events_and_registration.sql`
- **Tables:** `events`, `event_registration_form_fields`, `event_registrations`
- **Purpose:** This portal is the **receiver** for events; the partner portal posts events here. Users view events and register via a backend-configured form.

## Tables

### `events`

- Core fields: `title`, `description`, `city`, `venue`, `event_date`, `start_time`, `end_time`, `timezone`
- **Banner:** `banner_image_url` — wide image (width > height), shown at top of event detail
- **Flyer:** `flyer_image_url` — shown below description on event detail
- `audience_tags` (text array) — e.g. Graduate, Engineering
- `external_id` — partner portal event id for sync/dedup
- `is_published`, `source_portal`, registration window (`registration_opens_at`, `registration_closes_at`), `max_attendees`, `is_online`

### `event_registration_form_fields`

- **Backend-driven form:** each row = one field
- `event_id`, `sort_order`, `field_key`, `label`, `field_type` (`input` | `radio` | `select` | `textarea`), `placeholder`, `is_required`, `options` (JSONB for radio/select: `[{ "value": "x", "label": "X" }]`), `help_text`

### `event_registrations`

- One row per registration: `event_id`, `user_id` (nullable for guests), `email`, `form_data` (JSONB), `status`
- Unique on `(event_id, user_id)` when `user_id` is not null (one registration per user per event)

## Running the migration

```bash
# From project root, run against your Neon Postgres DB (e.g. via psql or your migration runner)
psql $DATABASE_URL -f migrations/020_create_events_and_registration.sql
```

Ensure `uuid-ossp` is enabled (see migration 001).

## Partner portal integration

- Partner portal creates/updates rows in `events` (and optionally `event_registration_form_fields`).
- This app lists events (ordered by `event_date` desc), shows event detail (banner → details → description → flyer → registration form), and submits to `event_registrations` via `POST /api/events/[id]/register` with `{ "form_data": { "field_key": "value", ... } }`.
