# Verification System Implementation Guide

## Overview

This verification system ensures students are registering while maintaining accessibility. It uses profile completion scoring and automatic verification tiers.

## Database Schema

### Users Table Additions
- `verification_level`: 'basic', 'student_verified', 'institution_verified'
- `profile_completion_percentage`: 0-100 score
- `is_verified_student`: Boolean flag
- `trust_score`: 0-100 based on completion
- `student_id_number`: Optional verification field

### Profile Completion Scoring

**Total: 100 points**

| Section | Points | Description |
|---------|--------|-------------|
| **Basic Info (20)** | | |
| Email | 5 | Email is set |
| Name | 10 | First + Last name |
| Location | 5 | City or Country set |
| **Academic Info (40)** | | |
| Academic Info Exists | 10 | Has academic_info record |
| University | 15 | University selected |
| Program | 10 | Program selected |
| Academic Year | 5 | Academic year selected |
| **Profile Enhancements (40)** | | |
| Profile Picture | 10 | Profile picture uploaded |
| Achievements | 10 | At least 1 achievement |
| Courses | 10 | At least 1 course |
| Networking Goals | 10 | At least 1 networking goal |

**Verification Tiers:**
- **Basic** (0-79%): Email verified only
- **Student Verified** (80%+): Profile complete with academic info
- **Institution Verified**: Optional school email verification

## Implementation Flow

### 1. Registration Flow

```
Step 1: Email & Password
├─ Validate email format
├─ Check uniqueness
└─ Set verification_level = 'basic'

Step 2: Email Verification
├─ Send verification code
├─ Verify code
└─ Update email_verified = true

Step 3: Personal Info
├─ First Name, Last Name
├─ Location (City/Country)
└─ Calculate completion (≈20%)

Step 4: Academic Info (REQUIRED)
├─ University (from lookup)
├─ Program (from lookup)
├─ Academic Year (from lookup)
├─ [Optional] Student ID
└─ Calculate completion (≈60%)

Step 5: Profile Enhancement
├─ Upload Profile Picture (+10%)
├─ Add Achievements (+10%)
├─ Add Courses (+10%)
├─ Set Networking Goals (+10%)
└─ Auto-verify when ≥80%
```

### 2. Auto-Verification Logic

**Trigger Conditions:**
- Profile completion ≥ 80%
- Academic info exists (university + program)
- Verification level is 'basic'

**Auto Actions:**
- Set `verification_level` = 'student_verified'
- Set `is_verified_student` = true
- Set `verified_at` = current timestamp
- Set `verification_method` = 'profile'

### 3. Feature Access Control

**Basic (0-79%):**
- ✅ Browse profiles
- ✅ View public content
- ❌ Full search
- ❌ Join study groups
- ❌ Send messages

**Student Verified (80%+):**
- ✅ All basic features
- ✅ Full search functionality
- ✅ Join/create study groups
- ✅ Send/receive messages
- ✅ Profile appears in search results

**Institution Verified:**
- ✅ All student verified features
- ✅ Priority in search results
- ✅ Trust badge displayed
- ✅ Verified badge on profile

## API Endpoints Needed

### Registration & Verification
```
POST /api/auth/register
POST /api/auth/verify-email
POST /api/auth/resend-verification
```

### Profile Management
```
GET /api/profile/completion
GET /api/profile/status
PUT /api/profile/basic-info
PUT /api/profile/academic-info
POST /api/profile/picture
```

### Verification
```
POST /api/verification/institution-verify
GET /api/verification/status
GET /api/verification/history
```

## Frontend Implementation

### Registration Component Structure

```typescript
// Registration steps
enum RegistrationStep {
  EMAIL_PASSWORD = 1,
  EMAIL_VERIFICATION = 2,
  PERSONAL_INFO = 3,
  ACADEMIC_INFO = 4,
  PROFILE_ENHANCEMENT = 5
}

// Profile completion checker
interface ProfileCompletion {
  percentage: number;
  missingSections: string[];
  nextSteps: string[];
}
```

### Profile Completion UI

```tsx
// Progress bar component
<ProfileCompletionBar 
  percentage={user.profile_completion_percentage}
  verificationLevel={user.verification_level}
/>

// Missing sections display
<MissingSections 
  sections={missingSections}
  onComplete={handleSectionComplete}
/>

// Feature unlock notifications
<FeatureUnlock 
  unlocked={completion >= 80}
  message="Complete your profile to unlock search and messaging"
/>
```

## Database Triggers

The system uses PostgreSQL triggers to automatically:
1. Calculate completion percentage when profile changes
2. Update verification level when threshold is met
3. Update trust score based on completion
4. Track profile completion snapshots

## Verification Methods

### 1. Email Verification
- Standard email verification code
- Required for all accounts
- Sets `email_verified = true`

### 2. Profile Verification (Automatic)
- Triggers at 80% completion
- Requires academic info
- Sets `verification_level = 'student_verified'`

### 3. Institution Verification (Optional)
- Manual or automated school email verification
- Requires school email domain match
- Sets `verification_level = 'institution_verified'`

### 4. Peer Verification (Future)
- Other verified users can verify connections
- Increases trust score
- Requires manual implementation

## Monitoring & Analytics

### Track:
- Registration completion rates
- Profile completion distribution
- Verification level distribution
- Time to verification
- Drop-off points in registration

### Metrics:
```sql
-- Average completion percentage
SELECT AVG(profile_completion_percentage) FROM users;

-- Verification distribution
SELECT verification_level, COUNT(*) 
FROM users 
GROUP BY verification_level;

-- Completion rate by step
SELECT 
  COUNT(*) FILTER (WHERE email_verified) as email_verified,
  COUNT(*) FILTER (WHERE academic_info IS NOT NULL) as academic_added,
  COUNT(*) FILTER (WHERE verification_level = 'student_verified') as verified
FROM users;
```

## Security Considerations

1. **Rate Limiting**: Limit verification attempts
2. **Email Verification**: Required before full access
3. **Profile Spam Prevention**: Require minimum completion for messaging
4. **Trust Score**: Use for moderation and filtering
5. **Manual Review**: Flag suspicious accounts for admin review

## Testing Checklist

- [ ] Email verification works
- [ ] Profile completion calculates correctly
- [ ] Auto-verification triggers at 80%
- [ ] Feature access based on verification level
- [ ] Triggers update completion on profile changes
- [ ] Academic info is required for verification
- [ ] Progress bar updates in real-time
- [ ] Missing sections display correctly

## Migration Steps

1. Run migration `007_add_verification_system.sql`
2. Backfill existing users:
   ```sql
   UPDATE users 
   SET profile_completion_percentage = calculate_profile_completion(id);
   ```
3. Update existing users with academic info to 'student_verified'
4. Test verification flow
5. Deploy frontend changes

## Next Steps

1. ✅ Database schema created
2. 🔄 Create API endpoints
3. 🔄 Build registration flow UI
4. 🔄 Implement completion calculation
5. 🔄 Add feature access control
6. 🔄 Create admin verification panel


