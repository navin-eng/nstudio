# NStudio System Walkthrough

## What is included

NStudio is organized as a two-part studio system:

- `client/` - Next.js App Router website and dashboards.
- `server/` - Express API with Prisma models for auth, leads, blog posts, portfolio items, projects, tasks, invoices, HR records, assets, messages, and audit logs.

The public website covers the premium agency experience: homepage, services, portfolio, testimonials, pricing, about, careers, FAQ, blog, privacy, and terms.

The management system now includes:

- Admin console at `/admin`
- Client portal at `/portal`
- Backend health check at `/api/health`
- Auth routes at `/api/auth`
- Blog, portfolio, and lead routes at `/api/blog`, `/api/portfolio`, and `/api/leads`

## Local setup

From the repository root:

```powershell
cd C:\Users\navin\OneDrive\Desktop\nstudio
```

Start the frontend:

```powershell
cd client
npm run dev
```

Open:

```text
http://localhost:3000
```

Start the backend in a second terminal:

```powershell
cd server
npm run dev
```

The API runs at:

```text
http://localhost:5000
```

## Demo routes

- `/` - Public website homepage
- `/about` - Studio story, values, team, and stats
- `/pricing` - Service packages and add-ons
- `/faq` - Filterable FAQ
- `/careers` - Open roles and application links
- `/blog` - Blog feed with category filters
- `/privacy` - Privacy policy
- `/terms` - Terms of service
- `/portal` - Client workspace
- `/admin` - Studio operations console

## Admin console

The admin console is a studio operating dashboard with these modules:

- Overview - revenue, lead, project, conversion, priority, and delivery health cards
- CRM - searchable lead pipeline, backed by the Express API when the server is running
- Projects - kanban-style delivery state
- HR - employee workload and attendance snapshot
- Accounting - invoice and receivables queue
- DAM - digital asset management list with version context
- CMS - blog, case study, pricing, and campaign content state

The admin page auto-attempts a demo login with:

```text
admin@nstudio.com
nstudio123
```

If the backend is not running, it falls back to realistic local demo data so the UI remains reviewable.

## Client portal

The client portal includes:

- Dashboard metrics and active project progress
- New project brief submission UI
- Project milestone tracking
- Shared file and upload workspace
- Client/studio message thread
- Invoice list with mock payment action

This is currently a polished frontend workspace with local state. It is ready to connect to the Prisma `Project`, `Task`, `Asset`, `Message`, and `Invoice` models already present in the backend schema.

## Database notes

The implementation plan proposed PostgreSQL, but the current local Prisma schema uses SQLite:

```prisma
provider = "sqlite"
```

That makes local review simple because the seed database lives at:

```text
server/prisma/dev.db
```

For production, switch the Prisma provider and `DATABASE_URL` back to PostgreSQL, then run migrations against the deployed database.

## Verification checklist

Run the frontend production build:

```powershell
cd client
npm run build
```

Run the backend TypeScript build:

```powershell
cd server
npm run build
```

Manual review:

- Submit the homepage contact form and confirm the lead appears in `/admin` when the backend is running.
- Resize `/portal` and `/admin` across mobile, tablet, and desktop widths.
- Check `/blog`, `/pricing`, `/faq`, `/privacy`, and `/terms` for route availability.
- Confirm the public navbar and footer links navigate to real pages.

## Next production steps

- Add real authentication screens and protected route middleware.
- Replace portal local state with project, invoice, asset, and message APIs.
- Add file storage through Cloudinary, S3, or a similar provider.
- Add payment provider credentials for Stripe, Khalti, and eSewa.
- Add notification delivery for email and in-app alerts.
- Add role-based permissions for admins, employees, accountants, HR, and clients.
