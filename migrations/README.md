# Database Migrations

This directory contains SQL migration files for the Scholarfrik database schema.

## Migration Files

### Execution Order

Run migrations in the following order:

1. **001_create_lookup_tables.sql** - Creates all lookup/reference tables (countries, cities, universities, programs, etc.)
2. **002_create_core_tables.sql** - Creates core user tables (users with verification fields, admin_users, academic_info)
3. **003_create_feature_tables.sql** - Creates feature-specific tables (achievements, courses, research_interests, networking_goals)
4. **004_create_relationship_tables.sql** - Creates relationship tables (study_groups, connections, messages, search_history)
5. **005_seed_lookup_data.sql** - Seeds initial data into lookup tables
6. **007_add_verification_system.sql** - Adds verification tracking tables, functions, and triggers (must run after 002-004)

## Running Migrations

### Option 1: Run Individual Files

Run each migration file in order using your PostgreSQL client:

```bash
psql -h your-db-host -U your-username -d scholarfrik -f migrations/001_create_lookup_tables.sql
psql -h your-db-host -U your-username -d scholarfrik -f migrations/002_create_core_tables.sql
# ... and so on
```

### Option 2: Run All Migrations (Neon SQL Editor)

If using Neon PostgreSQL SQL Editor:
1. Copy and paste the contents of each file in order
2. Execute each file sequentially

### Option 3: Using psql with Master File

```bash
psql -h your-db-host -U your-username -d scholarfrik -f migrations/000_run_all_migrations.sql
```

## Database Schema Overview

### Lookup Tables
- **countries** - List of countries with ISO codes
- **cities** - Major cities linked to countries
- **universities** - Universities linked to countries/cities
- **programs** - Academic programs by category
- **academic_years** - Academic year options (1st Year, Graduate, etc.)
- **achievement_types** - Types of achievements (Scholarship, Award, etc.)
- **networking_goal_types** - Predefined networking goals

### Core Tables
- **users** - Regular user accounts (includes verification fields: verification_level, profile_completion_percentage, trust_score, etc.)
- **admin_users** - Admin accounts (separate table)
- **academic_info** - Academic information (one-to-one with users)
- **email_verification_tokens** - Email verification
- **password_reset_tokens** - Password reset functionality
- **user_verifications** - Verification tracking and history
- **profile_completion_snapshots** - Profile completion tracking over time

### Feature Tables
- **achievements** - User achievements
- **courses** - User courses
- **research_interests** - Research interests for graduate students
- **networking_goals** - User networking goals (max 5 per user)

### Relationship Tables
- **study_groups** - Study groups (max 5 members)
- **study_group_members** - Study group membership
- **study_group_invitations** - Study group invitations
- **connections** - User connections/friendships
- **conversations** - Messaging conversations
- **messages** - Individual messages
- **search_history** - User search history

## Initial Seed Data

The seed migration (005) includes:
- 10 African countries (Ghana, Nigeria, South Africa, etc.)
- Major cities in Ghana and other African countries
- Top 5 Ghana universities:
  - University of Ghana (UG)
  - Kwame Nkrumah University of Science and Technology (KNUST)
  - University of Cape Coast (UCC)
  - University for Development Studies (UDS)
  - Ashesi University (AU)
- 25 common academic programs
- 8 academic year options
- 10 achievement types
- 15 networking goal types

## Notes

- All tables use UUID for primary keys
- All tables include `created_at` and `updated_at` timestamps
- Automatic `updated_at` triggers are included
- Foreign key constraints ensure data integrity
- Indexes are created for frequently queried fields
- Soft deletes are implemented using `is_active` flags
- **Verification System**: Profile completion automatically calculated via database triggers
- **Auto-Verification**: Users auto-verified as 'student_verified' when profile ≥80% complete with academic info

## Extending the Schema

To add new lookup data (e.g., more universities, cities):
1. Connect to your database
2. Insert new records into the appropriate lookup table
3. Ensure `is_active` is set to `TRUE`

Example:
```sql
INSERT INTO universities (name, abbreviation, country_id, city_id, is_active)
SELECT 
    'New University Name',
    'NU',
    c.id,
    ct.id,
    TRUE
FROM countries c
JOIN cities ct ON ct.country_id = c.id
WHERE c.code = 'GH' AND ct.name = 'Accra';
```

