# SkillQuest — Career Journey Web App

Frontend implementation of the SkillQuest mobile UI reference, rebuilt as a responsive React + TypeScript website.

> **Reference note:** the Figma URLs supplied with the brief could not be opened in this environment. The implementation is therefore grounded in the uploaded SkillQuest reference image and `SKILLQUEST.pdf` (one page containing the 30-panel contact sheet), plus the written functional specification. It does not claim to reproduce inaccessible Figma layers or original source assets.

## Included

- 30 numbered journey panels represented by navigable pages, from splash/registration through recruitment success and profile.
- Responsive desktop sidebar, mobile menu, and bottom navigation.
- Registration and login demo flows with basic validation.
- Company discovery, search, category exploration, company details, and opportunity cards.
- Simulation registration, task checklist, file selection validation, written response, submission state, and result/status views.
- Internship progress, preparation guide, personal-data form, document selection, review, and verification status.
- Editable profile and logout flow.
- Browser-local demo state using `localStorage`.
- Shared UI primitives, typed application state, sample data, and maintainable folder structure.

## Tech stack

- React 18 + TypeScript
- Vite
- React Router
- Lucide React
- CSS (responsive layout and component styles)

## Run locally

Requires Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

Create a production build:

```bash
npm run build
npm run preview
```

## Main routes / panel map

| Panel | Route | Purpose |
|---:|---|---|
| 01 | `/welcome` | Splash / welcome |
| 02 | `/register` | Registration |
| 03 | `/dashboard` | Main dashboard |
| 04 | `/categories` | Career categories |
| 05 | `/companies/technova` | Company detail |
| 06 | `/simulations/analisa-laporan` | Simulation detail |
| 07 | `/simulations/analisa-laporan/instructions` | Simulation brief |
| 08 | `/simulations` | Simulation library |
| 09 | `/simulations/analisa-laporan/tasks` | Task checklist |
| 10 | `/simulations/analisa-laporan/upload` | File submission |
| 11 | `/simulations/analisa-laporan/answer` | Written answer |
| 12 | `/simulations/analisa-laporan/submitted` | Submission confirmation |
| 13 | `/simulations/status` | Simulation status |
| 14 | `/dashboard/after-submission` | Dashboard after submission |
| 15 | `/simulations/result` | Simulation result |
| 16 | `/internship/accepted` | Passed simulation / interview stage |
| 17 | `/internship/progress` | Internship journey progress |
| 18 | `/internship/welcome` | Internship welcome |
| 19 | `/internship/status` | Internship status |
| 20 | `/internship` | Internship dashboard |
| 21 | `/preparation` | Preparation guide |
| 22 | `/personal-data/progress` | Personal-data progress |
| 23 | `/personal-data` | Personal information form |
| 24 | `/personal-data/documents` | Document selection |
| 25 | `/personal-data/review` | Administration review |
| 26 | `/verification/waiting` | Verification waiting screen |
| 27 | `/verification/status` | Verification status |
| 28 | `/recruitment/result` | Final assessment result |
| 29 | `/recruitment/accepted` | Recruitment success notification |
| 30 | `/profile` | User profile |

## Demo behavior and limitations

This repository is a **frontend-only demonstration**. It does not include a production authentication provider, backend API, real company integration, recruitment decisions, or cloud file storage.

- Registration and login are local demo interactions. They do not create real accounts.
- Application state is persisted in the current browser's `localStorage`.
- File inputs validate the extension and size in the browser. Only file metadata is stored; file bytes are not uploaded to a server or persisted as documents.
- Verification controls on Panel 27 are demo controls for exploring pending, revision, and approved states. They are not connected to an actual HR process.
- Company, job, deadline, date, and assessment information are sample content for the UI demonstration.
- `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are placeholders only. No Supabase client is configured.

Before production use, add a backend/auth provider, database policies, signed file uploads, server-side validation, audit trails, and role-based access. Never put service-role keys or private credentials in Vite client-side environment variables.

## GitHub repository

```bash
git init
git add .
git commit -m "Build SkillQuest web app"
git branch -M main
git remote add origin https://github.com/<your-account>/skillquest.git
git push -u origin main
```

Create the GitHub repository first, then replace the placeholder remote URL with its actual URL.

## Deploy publicly

### Vercel (recommended)

1. Push the project to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Keep the framework preset as **Vite**.
4. Set Build Command to `npm run build` and Output Directory to `dist` (Vercel normally detects these automatically).
5. Deploy. The included `vercel.json` rewrites client-side routes to `index.html`.

### Netlify

1. Import the GitHub repository into Netlify.
2. Set Build Command to `npm run build`.
3. Set Publish Directory to `dist`.
4. Deploy. The included `public/_redirects` file provides SPA route fallback.

After deployment, use the public URL provided by the hosting platform. Custom domains can be attached in the platform's domain settings.

## Project structure

```text
skillquest/
├── public/
│   ├── favicon.svg
│   └── _redirects
├── src/
│   ├── components/
│   │   ├── common/
│   │   └── layout/
│   ├── context/
│   ├── data/
│   ├── pages/
│   ├── types/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```
