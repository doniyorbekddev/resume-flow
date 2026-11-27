# PROJECT: AI CV BUILDER — MVP 1.0

Act as a senior full-stack software engineer, SaaS product architect, UI/UX designer, and security-conscious developer.

Build a complete, working, production-minded MVP of a modern AI-powered CV/resume builder platform. Do not just create a static landing page or mockup. Build a real application with functioning frontend, backend, database integration, authentication, CV editing, templates, autosave, and PDF export.

## 1. PRODUCT VISION

Create a modern SaaS platform where users can:

1. Register and sign in.
2. Create a professional CV easily.
3. Enter their personal information, work experience, education, skills, languages, projects, and certifications.
4. Choose from beautiful professional resume templates.
5. Edit their CV and see a live preview.
6. Save their CV and return to it later.
7. Download a clean, professional PDF.
8. Use AI to improve CV descriptions and professional summaries.

The product should feel like a real premium SaaS, not a generic admin panel.

Product working name: **ResumeFlow**

Keep the product name configurable.

---

## 2. REQUIRED TECHNOLOGY STACK

### Frontend
- Next.js using App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- Lucide React
- React Hook Form
- Zod
- Zustand for editor state
- TanStack Query for API state when appropriate

### Backend
- Node.js
- Express.js
- TypeScript
- REST API architecture
- Modular architecture

### Database
- PostgreSQL hosted on Neon
- Prisma ORM
- Prisma migrations

### Authentication
Implement secure authentication:
- Register
- Login
- Logout
- Current user session
- Protected routes
- Password hashing with Argon2 or bcrypt
- Secure HttpOnly cookies
- Server-side authentication checks
- Authorization checks for all user-owned CV resources

Do not store sensitive authentication tokens in localStorage.

### PDF
Use Puppeteer for generating downloadable PDF files from carefully designed CV HTML templates.

PDF requirements:
- A4 page size
- Correct margins
- High-quality typography
- Print-safe colors
- No clipping or overflow
- Correct page breaks
- No browser UI in exported document
- Support multiple pages when content requires it
- Preserve template layout

### AI
Create an AI service abstraction.

AI features:
- Generate professional summary
- Improve work experience descriptions
- Rewrite descriptions professionally
- Generate achievement bullet points
- Suggest relevant skills based on profession
- Translate CV content between Uzbek and English

Use an AI provider through server-side integration only. Never expose AI API keys in the browser.

If AI credentials are not configured, show a clear setup message. Do not simulate AI responses or pretend that AI is working.

---

## 3. PROJECT ARCHITECTURE

Use a clean monorepo architecture:

resume-flow/
  frontend/
  backend/
  packages/
    shared/
  docker-compose.yml
  README.md
  .gitignore

Frontend:

frontend/
  src/
    app/
      (marketing)/
      (auth)/
      dashboard/
      builder/
      templates/
    components/
      ui/
      layout/
      editor/
      templates/
    features/
      auth/
      resumes/
      editor/
      templates/
    hooks/
    lib/
    store/
    types/

Backend:

backend/
  src/
    modules/
      auth/
      users/
      resumes/
      templates/
      ai/
      pdf/
    middleware/
    config/
    lib/
    utils/
    app.ts
    server.ts

Use modular, maintainable code. Avoid huge files and duplicated business logic.

Use shared types and validation schemas where practical.

---

## 4. DESIGN DIRECTION

Create a premium, minimalist, modern SaaS interface.

Visual inspiration:
- Linear
- Notion
- Stripe
- Framer
- Modern resume SaaS products

Design should feel:
- Clean
- Professional
- Trustworthy
- Minimal
- Premium
- Easy to use
- Typography-focused

### Design system

Use:
- White / soft gray background
- Dark navy or charcoal text
- One restrained accent color such as indigo or blue
- Subtle borders
- Soft shadows only when necessary
- Rounded corners, not excessive
- Consistent spacing
- Modern typography
- Beautiful empty states
- Smooth but subtle transitions

Avoid:
- Excessive gradients
- Random colors
- Too many cards
- Oversized rounded corners everywhere
- Generic AI-generated dashboard look
- Unnecessary animations
- Emoji used as interface icons

Use Lucide icons.

Support dark mode and light mode.

The entire UI must be responsive and polished on:
- Desktop
- Laptop
- Tablet
- Mobile

---

## 5. LANDING PAGE

Create a complete high-quality landing page.

### Header
- Logo
- Templates
- How it works
- Features
- Login
- Get started button

### Hero section
Headline:

"Create a professional CV that gets noticed."

Supporting text:

"Build a beautiful, job-ready resume in minutes. Choose a template, tell your story, and download your CV."

Buttons:
- Create my CV
- Explore templates

Include a visually impressive resume preview on the hero section.

### Additional sections
- Template gallery preview
- How it works (3 simple steps)
- Features
- AI-powered writing section
- CV examples
- Frequently asked questions
- CTA section
- Footer

Make all navigation functional.

---

## 6. AUTHENTICATION

Create these pages:

- /register
- /login
- /forgot-password (if implemented, make functional)

Registration:
- Full name
- Email
- Password
- Confirm password
- Validation
- Show/hide password
- Terms acceptance

Login:
- Email
- Password
- Remember me (if supported securely)
- Validation
- Error handling

After login, redirect to dashboard.

Protect all private pages.

Users must never access or modify another user's CV by changing an ID in a URL or API request.

---

## 7. USER DASHBOARD

Route:

/dashboard

Create a premium dashboard with:

- Welcome message
- Create new CV button
- Total resumes
- Recent CVs
- Resume cards
- Template preview thumbnails
- Last updated timestamps
- Resume status
- Edit CV
- Duplicate CV
- Delete CV with confirmation
- Rename CV

Empty state should be beautifully designed and encourage the user to create their first resume.

All dashboard data must come from the database.

---

## 8. CV CREATION WIZARD

Create a step-by-step CV builder.

Steps:

### Step 1 — Personal information
- Full name
- Professional title
- Email
- Phone
- Location
- Website
- LinkedIn URL
- GitHub URL
- Profile photo (optional)

### Step 2 — Professional summary
- Summary text editor
- AI improve button
- AI generate button

### Step 3 — Work experience
Support multiple entries.

Each entry:
- Company
- Position
- Location
- Start date
- End date
- Current job checkbox
- Description
- Achievement bullet points

Allow:
- Add experience
- Remove experience
- Reorder experience

### Step 4 — Education
- Institution
- Degree
- Field of study
- Start date
- End date
- Description

Allow multiple education entries.

### Step 5 — Skills
- Add skills
- Skill level optionally
- Remove skills
- Reorder skills

### Step 6 — Languages
- Language
- Proficiency level

### Step 7 — Projects
- Project name
- Description
- Technologies
- URL

### Step 8 — Certifications
- Certificate name
- Organization
- Date
- URL

All sections must be optional except the minimum required information needed to create a CV.

Allow users to hide or show sections in their CV.

---

## 9. CV EDITOR EXPERIENCE

Create a professional CV editing workspace.

Desktop layout:
- Left sidebar: editing sections
- Center/right area: CV preview
- Top toolbar: template, save status, download PDF, settings

The preview should render the actual selected template.

Features:
- Live preview updates as the user edits fields
- Autosave
- Save status indicator
- Saving
- Saved
- Error
- Manual save button
- Undo/redo if practical
- Change template
- CV color theme
- Font options
- Section visibility
- Drag-and-drop section ordering if reliable

The editor must be easy to use and must not feel cluttered.

Mobile:
- Switch between Edit and Preview tabs
- Forms must be comfortable to use
- Download remains accessible

Do not render a tiny unreadable CV preview on mobile.

---

## 10. CV TEMPLATE SYSTEM

Build at least 6 genuinely different professional templates.

Templates:

1. **Classic** — traditional professional CV
2. **Modern** — contemporary clean layout
3. **Minimal** — minimal typography and whitespace
4. **Executive** — senior professional look
5. **Creative** — more expressive design
6. **ATS Friendly** — single-column, recruiter-friendly, no unnecessary graphics

Each template must be visually distinct.

Requirements:
- A4 dimensions
- Proper typography
- Real layout
- Professional spacing
- Consistent hierarchy
- Multiple pages supported
- Long content handled correctly

Build a reusable template rendering system. Avoid copying and pasting the entire CV rendering logic into every template.

Templates should use the same CV data model.

Users must be able to switch templates without losing any data.

Create a template gallery with actual previews.

---

## 11. PDF EXPORT

Implement a real PDF generation service.

Endpoint:

POST /api/resumes/:id/pdf

Requirements:
- Authenticated user only
- Verify ownership
- Render selected template
- Generate PDF with Puppeteer
- Return downloadable PDF
- A4
- High quality
- Correct page breaks
- No content clipping
- Fonts embedded or reliably rendered
- Filename should be professional

Example:

Doniyorbek_Tursunov_CV.pdf

Implement proper loading and error states on the frontend.

Do not use a screenshot-based PDF if it produces poor quality or breaks text rendering.

---

## 12. AI FEATURES

Add AI buttons in relevant sections.

### Professional Summary
Allow:
- Generate from entered information
- Improve existing summary
- Change tone

### Work experience
Allow:
- Rewrite professionally
- Generate achievement bullets
- Make text concise
- Improve action verbs

### Skills
Allow:
- Suggest skills based on title and experience

### Translation
Allow:
- Uzbek → English
- English → Uzbek

AI output must not invent employment history, dates, degrees, or personal achievements.

AI should improve user-provided information, not fabricate credentials.

Add loading indicators, errors, and retry controls.

Create API endpoints with validation and rate limiting.

---

## 13. DATABASE

Use PostgreSQL with Neon and Prisma.

Design appropriate models such as:

- User
- Resume
- ResumeSection or structured resume data
- Template
- Subscription (schema-ready only; payment not needed in MVP)
- AI usage records if appropriate

A resume should contain structured data and template preferences.

Include:
- UUID identifiers
- Created timestamps
- Updated timestamps
- User ownership
- Draft status
- Template identifier
- Language
- Theme settings
- Resume content

Use Prisma migrations.

Do not rely on hardcoded mock resumes in production UI.

---

## 14. API

Create a well-structured REST API.

Auth:
- POST /api/auth/register
- POST /api/auth/login
- POST /api/auth/logout
- GET /api/auth/me

Resumes:
- GET /api/resumes
- POST /api/resumes
- GET /api/resumes/:id
- PATCH /api/resumes/:id
- DELETE /api/resumes/:id
- POST /api/resumes/:id/duplicate
- POST /api/resumes/:id/pdf

Templates:
- GET /api/templates
- GET /api/templates/:id

AI:
- POST /api/ai/summary
- POST /api/ai/improve-experience
- POST /api/ai/generate-bullets
- POST /api/ai/suggest-skills
- POST /api/ai/translate

Validate all inputs.

Use centralized error handling.

Use consistent API response formats.

---

## 15. SECURITY

Implement security best practices:

- Password hashing
- Secure session or refresh-token strategy
- HttpOnly cookies
- Appropriate SameSite and Secure settings in production
- CORS configured for frontend origin
- Rate limiting
- Input validation
- SQL injection prevention through Prisma
- XSS prevention
- CSRF protection appropriate to auth strategy
- Authorization checks
- Ownership checks on every resume endpoint
- File upload validation
- AI endpoint rate limits
- Secrets stored in environment variables

Never expose:
- Database connection string
- AI API key
- JWT secret
- Session secrets

Create .env.example files.

Do not commit secrets.

---

## 16. UX REQUIREMENTS

Every button must work.

Every form must have:
- Validation
- Loading states
- Success feedback
- Error feedback

Create:
- Skeleton loaders
- Toast notifications
- Empty states
- Confirmation dialogs
- Error pages
- 404 page

Do not create buttons that are decorative but do nothing.

Do not use fake data as if it were real user data.

---

## 17. INTERNATIONALIZATION

MVP languages:
- English
- Uzbek

Prepare the architecture so Russian can be added later.

Template content must support multilingual data.

CV content language must be independent from UI language.

---

## 18. TESTING

Write tests for critical functionality:

- Registration
- Login
- Authorization
- CV creation
- CV updating
- CV deletion
- CV duplication
- Ownership protection
- Validation
- PDF export
- AI endpoint validation

Run:
- TypeScript checks
- Linting
- Backend tests
- Frontend build

Fix errors instead of ignoring them.

---

## 19. DEPLOYMENT

Prepare the project for deployment.

Create:
- Dockerfiles
- docker-compose.yml for local development
- Backend Docker configuration
- Frontend Docker configuration if appropriate
- Environment variable documentation
- Neon PostgreSQL configuration
- Production build setup
- Health check endpoint
- README

Deployment should support:
- Frontend hosting
- Backend hosting
- Neon PostgreSQL

Do not assume that environment variables or external services are configured.

---

## 20. IMPLEMENTATION STRATEGY

Work in phases.

### Phase 1
- Inspect the current workspace
- Determine if an existing project should be preserved
- Create project structure
- Configure frontend and backend
- Configure TypeScript
- Configure Tailwind and shadcn/ui
- Configure Prisma and Neon
- Create environment examples

### Phase 2
- Implement database models
- Implement authentication
- Implement API architecture
- Implement authorization

### Phase 3
- Create landing page
- Create authentication pages
- Create dashboard
- Create template gallery

### Phase 4
- Implement CV wizard
- Implement editor
- Implement state management
- Implement autosave
- Implement live preview

### Phase 5
- Build six templates
- Implement template switching
- Implement section visibility
- Implement styling settings

### Phase 6
- Implement PDF service
- Test PDF output
- Fix pagination and layout issues

### Phase 7
- Implement AI features
- Add rate limiting
- Add error handling

### Phase 8
- Run complete tests
- Fix bugs
- Test responsiveness
- Check security
- Prepare README and deployment configuration

---

## 21. IMPORTANT WORK RULES

- First inspect the workspace.
- Do not destroy or overwrite existing project files without understanding them.
- Build the real application, not just a design mockup.
- Do not leave critical functionality as TODO.
- Do not create fake AI functionality.
- Do not hardcode user data.
- Do not build unnecessary features outside the MVP scope.
- Use clean, readable, maintainable code.
- Reuse components.
- Use strict TypeScript.
- Follow secure backend practices.
- Make reasonable technical decisions independently.
- If a service requires credentials, implement its integration and clearly document the required environment variables.
- Keep the UI premium and polished.
- Verify the application by running it and testing important flows.

## 22. DEFINITION OF DONE

The MVP is considered complete only when a user can:

1. Open the landing page.
2. Register an account.
3. Log in.
4. Create a CV.
5. Enter personal details.
6. Add work experience and education.
7. Add skills and languages.
8. Select a template.
9. See the CV preview update.
10. Save and return to the CV later.
11. Edit the CV.
12. Duplicate or delete it.
13. Download a professional PDF.
14. Use AI features when the AI provider is configured.
15. Use the application on desktop and mobile.

Start by inspecting the workspace and then implement the MVP end-to-end. Prioritize functionality, visual quality, data integrity, and security. Do not stop after creating the landing page.
