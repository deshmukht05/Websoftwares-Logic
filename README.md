# Web Solutions — EdTech & Software Studio Website

A responsive, data-driven **React.js + Tailwind CSS v4** web application for **Web Solutions** (Nagpur, India), combining live project IT training with custom software development services.

## Key Features

- **Dark Hover Mega Menu** — Focused navigation for Frontend Development, Backend & Full-Stack, Software Testing & QA, and Core Programming tracks.
- **Interactive Courses Catalog** — Category filtering, dual-row infinite technology marquee with Devicon & Lucide icons, 3-tier plan comparison, and dedicated week-by-week syllabus pages (`/courses/:slug`).
- **QR Certificate Verification (`/verify.html`)** — Instant credential lookup by Certificate ID with capstone project details and active status.
- **Filterable Careers Board (`/careers`)** — Live search plus department, job type, and work-mode filters with an interactive application modal.
- **Role-Based Client Portal (`/portal`)** — Protected dashboard with session timer, expandable module/lesson progress tracking, study handbooks, and earned credentials.
- **Services, Projects & Contact** — Milestone-based service offerings, 4-step delivery process, shipped case studies, inquiry form, and printable brochure/lead modals.
- **Data-Driven Architecture** — All courses, services, projects, careers, certificates, and navigation menus are powered by modular JSON files in `src/api/`.

## Tech Stack

- **Framework:** React.js (JSX) + Vite
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing:** React Router (`react-router-dom`)
- **Icons:** Lucide React (`lucide-react`) + Devicon SVGs
- **Typography:** Plus Jakarta Sans (UI/body) & Bodoni Seventytwo ITC Bold Italic (display accents)
- **Palette:** Primary `#CE4F2F` · Secondary `#0A0A0C` · Highlight `#8E1523`

## Project Structure

```text
src/
├── api/
│   ├── brochures.json
│   ├── careers.json
│   ├── certificates.json
│   ├── courseMegaMenu.json
│   ├── courses.json
│   ├── navigation.json
│   ├── portalModules.json
│   ├── projects.json
│   ├── services.json
│   └── solutions.json
├── components/
│   ├── common/
│   │   ├── Breadcrumb.jsx
│   │   ├── BrochureModal.jsx
│   │   ├── CourseCard.jsx
│   │   ├── LeadModalForm.jsx
│   │   └── Toast.jsx
│   └── layout/
│       ├── Footer.jsx
│       ├── Navbar.jsx
│       └── ProtectedRoute.jsx
├── context/
│   └── AuthContext.jsx
├── hooks/
│   └── useSEO.js
├── pages/
│   ├── CareersPage.jsx
│   ├── ClientPortalPage.jsx
│   ├── ContactPage.jsx
│   ├── CourseDetailsPage.jsx
│   ├── CoursesPage.jsx
│   ├── HomePage.jsx
│   ├── LoginPage.jsx
│   ├── ProjectsPage.jsx
│   ├── RegisterPage.jsx
│   ├── ServicesPage.jsx
│   └── VerifyCertificatePage.jsx
├── styles/
│   └── index.css
├── App.jsx
└── main.jsx
```

## Getting Started

### 1. Install Dependencies

```bash
npm install react react-dom react-router-dom lucide-react
npm install -D vite @vitejs/plugin-react tailwindcss @tailwindcss/vite
```

### 2. Load Google Font in `index.html`

Add **Plus Jakarta Sans** inside the `<head>` of your `index.html`:

```html
<link rel="preconnect" href="[https://fonts.googleapis.com](https://fonts.googleapis.com)" />
<link rel="preconnect" href="[https://fonts.gstatic.com](https://fonts.gstatic.com)" crossorigin />
<link
  href="[https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap](https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap)"
  rel="stylesheet"
/>
```

### 3. Run the Development Server

```bash
npm run dev
```

### 4. Build for Production

```bash
npm run build
```

## Sample Certificate IDs (for Testing `/verify.html`)

- `WS-2026-CPP-1042` — C & C++ Programming Foundations
- `WS-2026-FS-2088` — Full-Stack React, Node.js & SQL Live Track
- `WS-2026-PY-3019` — Python Programming & Automation Engineering

## License

This project is proprietary to **Web Solutions** unless otherwise specified.
