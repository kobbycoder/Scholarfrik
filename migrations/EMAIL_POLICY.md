# Email Policy Documentation

## Email Acceptance Policy

**Scholarfrik accepts both school and personal email addresses** - no restrictions on email domains.

### Key Points:

1. **No Domain Restrictions**: Students can register with any valid email address
   - School emails: `student@university.edu.gh`, `student@ug.edu.gh`, etc.
   - Personal emails: `student@gmail.com`, `student@yahoo.com`, etc.
   - Any other valid email format

2. **Why No Restrictions?**
   - **Maximum Accessibility**: Allows students from any institution to join
   - **Flexibility**: Many students prefer using personal emails
   - **Barrier Reduction**: Removes friction from registration process
   - **International Students**: Some institutions may not provide school emails

3. **Email Fields in Database**:
   - `email` (required): Primary email address (any valid email)
   - `email_type` (optional): 'school' or 'personal' - for analytics only
   - `alternate_email` (optional): Additional email if student wants to provide both

## Application-Level Validation

### Email Format Validation

At the application level, validate:
- ✅ Basic email format (contains @, valid domain)
- ✅ Email uniqueness (already enforced by database UNIQUE constraint)
- ❌ NO domain restrictions or whitelist checks

### Example Validation Rules:

```typescript
// ✅ GOOD - Basic format validation
const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// ❌ BAD - Don't restrict domains
const isSchoolEmail = (email: string): boolean => {
  return email.endsWith('.edu') || email.endsWith('.edu.gh');
};
```

### Optional: Email Type Detection

For analytics purposes, you can optionally detect email type:

```typescript
// Optional helper function for analytics
const detectEmailType = (email: string): 'school' | 'personal' => {
  const schoolDomains = ['.edu', '.edu.gh', '.ac.gh', '.ac.za', '.edu.ng'];
  const domain = email.split('@')[1]?.toLowerCase() || '';
  
  return schoolDomains.some(ext => domain.endsWith(ext)) 
    ? 'school' 
    : 'personal';
};
```

**Note**: This is for analytics only - never restrict registration based on email type!

## Registration Flow

1. **User enters email** → Any valid email format accepted
2. **Email validation** → Check format only (not domain)
3. **Email uniqueness check** → Ensure email doesn't exist
4. **Optional**: Auto-detect email_type for analytics
5. **Save to database** → No restrictions

## Benefits

- **Increased Registration**: Lower barrier to entry
- **Student Choice**: Students use preferred email
- **Analytics**: Optional email_type tracking for insights
- **Flexibility**: Accommodates international students

## Future Considerations

If needed in the future, you could:
- Add email preferences (which email to use for notifications)
- Allow email updates/changes
- Support multiple email addresses per account
- Add email domain suggestions (but not restrictions)

## Database Schema

```sql
-- Users table supports any email format
email VARCHAR(255) NOT NULL UNIQUE, -- Accepts any valid email
email_type VARCHAR(20), -- Optional: 'school' or 'personal'
alternate_email VARCHAR(255), -- Optional: Secondary email
```

## Migration Notes

If updating existing database:
```sql
-- Add new columns to existing users table
ALTER TABLE users 
ADD COLUMN IF NOT EXISTS email_type VARCHAR(20),
ADD COLUMN IF NOT EXISTS alternate_email VARCHAR(255);

CREATE INDEX IF NOT EXISTS idx_users_email_type ON users(email_type);
```


