# Gulshan Pratap — Developer & Data Analyst Portfolio

Interactive personal portfolio built with **Next.js 16**, **React 19**, and **Tailwind CSS 4**, featuring a 3D Bento card layout, an interactive CLI terminal, verified certificate inspection modal, and filterable project showcases.

**Live Site:** [portfolio-g82n.vercel.app](https://portfolio-g82n.vercel.app)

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