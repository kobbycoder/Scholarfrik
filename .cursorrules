# Scholafrik Platform - Comprehensive Development Guide

## Project Overview
Scholafrik is a dynamic online platform designed to connect African students worldwide, fostering a global community where academic, professional, and personal growth can thrive. The platform enables students to find peers based on academic programs, universities, research interests, and geographical location through intuitive search functionality.

## Tech Stack
- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS
- **Database**: Neon PostgreSQL
- **Focus**: Modern, beautiful UI with indigenous African touch and quality UX

## Core Features & Functionality

### 1. Landing Page (Public) Requirements
- **Marketing-Focused Homepage**: User-friendly, intuitive design with African cultural elements
- **Value Proposition**: Clear explanation of platform benefits for African students
- **Search Preview/Teaser**: Demo search interface showing potential without full functionality
- **Community Showcase**: Anonymized/demo student profiles highlighting diversity
- **Success Stories**: Testimonials and connection success stories
- **Header Navigation**: Logo, Login/Sign-Up, About, Blog
- **Call-to-Action**: Prominent signup buttons throughout the page
- **Blog/News Section**: Updates about studying abroad opportunities and events
- **Footer**: Links to About, Privacy Policy, Terms of Service, Social Media, Contact
- **Multilingual Support**: English, French, Portuguese, and select African languages

### 2. Dashboard (Post-Login) - Full Platform Functionality

#### Search & Discovery System:
- **Complete Search Functionality**: Full search bar with filters for:
  - Academic Programs
  - Universities
  - Research Interests  
  - Location (city/country)
- **Advanced Filters**: Additional filtering options for detailed matching

### 3. Student Profile System

#### Profile Structure:
```
Header Section:
- Profile Picture
- Full Name
- Program of Study (with specializations)
- University/Institution
- Current Status (Active/Completed)
- Location (City, Country)

Achievements Section:
- Academic achievements (scholarships, awards, honors)
- Research grants/opportunities
- Leadership roles
- Volunteer work/community involvement
- Internships/work experience

Courses Section:
- Complete course listings (name, code, professor, description)
- Favorite courses with impact descriptions
- Course insights and key takeaways
- Recommended resources (books, links, materials)

Department/School Insights:
- Department strengths and challenges
- University resources (libraries, labs, career centers)
- Faculty feedback and mentorship experiences
- Department culture insights

Program Insights:
- Overall program experience
- Advice for future students
- Program highlights and challenges
- Areas for improvement

Networking & Collaboration:
- Research interests (for graduate students)
- Networking goals (max 5 from predefined list):
  * Form/Join Study Groups
  * Collaborate on Research/Projects
  * Answer/Ask Subject Questions
  * Share Educational Resources
  * Course-specific Insights
  * Mentorship (Find/Provide)
  * Career Pathway Discussions
  * Academic Clubs/Organizations
  * Extracurricular Collaboration
  * Peer Review/Feedback
  * Professional Networking
  * Study Tips Exchange
  * Academic Debates
  * Cultural Perspectives
  * Achievement Tracking
```

### 4. Advanced Search & Discovery System (Dashboard Only)

#### Randomized Search Features:
- **Program-Based Search**: Connect students in same/similar academic programs globally
- **University Search**: Find peers from specific institutions
- **Research Interest Search**: Match graduate students by research areas
- **Location-Based Search**: Connect students in same geographical areas
- **Random Discovery**: Serendipitous connections with filtering options

#### Study Group Formation:
- Create/join study groups (max 5 members)
- Invitation system for group formation
- Group management and collaboration tools

### 5. Database Schema Requirements

#### Core Tables Needed:
```sql
Users/Students:
- id, email, password, profile_picture
- full_name, current_status, location
- created_at, updated_at, is_active

Academic_Info:
- user_id, program_of_study, university
- specializations, graduation_year
- academic_level (undergraduate/graduate/phd)

Achievements:
- user_id, achievement_type, title
- description, date_received, category

Courses:
- user_id, course_name, course_code
- professor_name, description, is_favorite
- insights, resources_recommended

Research_Interests:
- user_id, interest_area, description
- research_level, collaboration_open

Networking_Goals:
- user_id, goal_type, is_active
- priority_level

Study_Groups:
- id, name, description, created_by
- max_members, current_members, is_active

Study_Group_Members:
- group_id, user_id, role, joined_at

Search_History:
- user_id, search_type, search_params
- results_count, search_date
```

### 6. Design Requirements

#### Visual Design Principles:
- **Modern Aesthetic**: Contemporary design trends with clean, intuitive layouts
- **African Indigenous Touch**: Incorporate African colors, patterns, and cultural elements subtly
- **Responsive Design**: Mobile-first approach with seamless desktop experience
- **Accessibility**: WCAG compliant with proper contrast and semantic markup
- **Performance**: Fast loading, optimized images, efficient data fetching

#### UI/UX Guidelines:
- Warm, welcoming color palette inspired by African aesthetics
- Clean typography with clear hierarchy
- Intuitive navigation with breadcrumbs
- Interactive elements with hover effects and smooth transitions
- Loading states and error handling with friendly messaging
- Search results with filtering and sorting capabilities

### 7. Key User Flows

#### User Journey Flow:
1. **Public Landing Page**: Introduction, value proposition, demo content
2. **Registration**: Sign-up form with basic academic information
3. **Email Verification**: Confirm account
4. **Profile Creation Wizard**: Step-by-step detailed profile setup
5. **Dashboard Access**: Full platform functionality unlocked
6. **Welcome Tour**: Guide through search and connection features

#### Search & Connect Flow:
1. Dashboard search interface
2. Filter selection (program/university/research/location)
3. Randomized results display with profile previews
4. Detailed profile viewing
5. Connection/messaging initiation
6. Study group invitation system

#### Profile Management:
1. Dashboard with profile completion status
2. Section-by-section profile editing
3. Achievement and course management
4. Networking preferences settings
5. Privacy and visibility controls

### 8. Technical Implementation Notes

#### Next.js 15 App Router Structure:
```
app/
├── / (public landing page)
├── (auth)/
│   ├── login/
│   ├── register/
│   ├── verify-email/
│   └── layout.tsx
├── (dashboard)/ [Protected Routes]
│   ├── dashboard/
│   ├── profile/
│   ├── search/
│   ├── study-groups/
│   ├── messages/
│   └── layout.tsx
├── about/
├── blog/
├── privacy/
├── terms/
└── layout.tsx (root)
```

#### Key Components Needed:
- LandingHero (marketing homepage)
- SearchPreview (teaser functionality)
- ProfileBuilder (multi-step form)
- SearchInterface (with advanced filters)
- ProfileCard (for search results)
- StudyGroupManager
- AchievementsList
- CourseManager
- NetworkingGoalsSelector
- RandomizedSearchResults

#### Database Integration:
- Prisma ORM for type-safe database operations
- Connection pooling for Neon PostgreSQL
- Optimized queries for search functionality
- Real-time features using WebSockets for messaging

### 9. Performance & Optimization
- Image optimization for profile pictures
- Lazy loading for search results
- Caching strategies for frequently accessed data
- Search result pagination
- Progressive loading for large datasets

### 10. Security Considerations
- JWT authentication with secure session management
- Input validation and sanitization
- Rate limiting for search and messaging
- Privacy controls for profile visibility
- Secure file upload for profile pictures

### 11. Internationalization
- Support for English, French, Portuguese
- African language options where feasible
- Right-to-left language support consideration
- Cultural date and number formatting

## Development Priorities
1. **Phase 1**: Landing page, authentication, profile creation
2. **Phase 2**: Dashboard, basic search, profile management
3. **Phase 3**: Advanced search filters, study group functionality
4. **Phase 4**: Messaging system, blog/news section
5. **Phase 5**: Mobile optimization, multilingual support

## Success Metrics
- User registration and profile completion rates
- Search engagement and connection success
- Study group formation and activity
- User retention and platform growth
- Cross-cultural connection facilitation

## Key User Experience Goals
- **Progressive Disclosure**: Public landing page hooks interest, dashboard delivers full value
- **Cultural Authenticity**: Celebrate African identity while maintaining global accessibility
- **Academic Focus**: Prioritize educational connections and collaborative learning
- **Privacy Protection**: Sensitive academic data only visible to authenticated community members
- **Seamless Onboarding**: Smooth transition from visitor to active community member

Please help me build this platform with a focus on creating an exceptional user experience that celebrates African student connections while maintaining modern web standards and performance.