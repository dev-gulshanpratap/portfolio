# Gulshan Pratap — Developer & Data Analyst Portfolio

[![CI](https://github.com/dev-gulshanpratap/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/dev-gulshanpratap/portfolio/actions/workflows/ci.yml)
[![Live Demo](https://img.shields.io/badge/Live_Demo-portfolio--g82n.vercel.app-059669?style=flat-square&logo=vercel&logoColor=white)](https://portfolio-g82n.vercel.app)
[![License: MIT](https://img.shields.io/badge/License-MIT-059669?style=flat-square)](./LICENSE)
![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)

Interactive personal portfolio built with **Next.js 16**, **React 19**, and **Tailwind CSS 4**, featuring a 3D Bento card layout, an interactive CLI terminal, verified certificate inspection modal, and filterable project showcases.

**Live Site:** [portfolio-g82n.vercel.app](https://portfolio-g82n.vercel.app)

---

## UI Preview

![Gulshan Pratap Portfolio Preview](./docs/portfolio-preview.png)

---

## Component Architecture

```mermaid
flowchart TD
    Layout["RootLayout (app/layout.js + ThemeProvider)"] --> Page["Homepage (app/page.js)"]
    Page --> Canvas["InteractiveCanvas3D & Header"]
    Page --> Hero["HomeSection (Bento Stats + InteractiveTerminal)"]
    Page --> Showcase["Projects (Category Filter) & Skills"]
    Page --> Creds["Experience (Certificate Modal + PDF) & Education"]
    Page --> Actions["Contact Form -> Server Action (app/Server.js)"]
    Page --> Assistant["ChatBot (Recruiter & Technical Q&A)"]
```

---

## Features

- **3D Bento Hero & Interactive Terminal**: Tilting bento cards paired with a simulated terminal experience (`InteractiveTerminal.jsx`) and animated 3D background (`InteractiveCanvas3D.jsx`).
- **Filterable Project Showcase**: Filter flagship work across **Data Science & ML**, **Full-Stack Systems**, and **IoT & Telemetry** (`Projects.jsx`).
- **Verified Credentials Lightbox**: Filterable certificates (Oracle OCI, Deloitte, IBM, HackerRank) with verification IDs, image preview modal, and PDF links (`Experience.jsx`).
- **Dark / Light Theme Support**: Class-based dark mode via `ThemeProvider.jsx` and `Outfit` Google Font typography.
- **Contact Form & Resume Access**: Built-in contact form backed by Next.js server actions (`app/Server.js`) and direct CV download (`public/GulshanPratap-CV.pdf`).

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | Next.js `^16.3.1`, React `19.1.0` |
| **Styling** | Tailwind CSS `^4`, PostCSS |
| **UI & Icons** | FontAwesome (`@fortawesome/react-fontawesome`), `typewriter-effect` |
| **Deployment** | Vercel |

---

## Project Structure

```text
portfolio/
├── app/
│   ├── layout.js          # Root layout, metadata & SEO tags
│   ├── page.js            # Main homepage composition
│   ├── globals.css        # Tailwind v4 styles & animations
│   └── Server.js          # Server-side contact form handler
├── components/
│   ├── Header.jsx         # Navigation & theme toggle
│   ├── HomeSection.jsx    # Hero bento cards & quick stats
│   ├── InteractiveTerminal.jsx
│   ├── Projects.jsx       # Filterable project cards
│   ├── Experience.jsx     # Verified certifications & modal
│   ├── Skills.jsx         # Technical & soft skills grid
│   ├── Education.jsx      # Academic timeline
│   ├── Contact.jsx        # Contact cards & direct form
│   ├── ChatBot.jsx        # Portfolio assistant widget
│   └── Footer.jsx
└── public/                # Profile assets, certificates & CV PDF
```

---

## Local Development

```bash
# Install dependencies
npm install

# Run development server (Turbopack)
npm run dev

# Build for production
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## License

Licensed under the [MIT License](./LICENSE).