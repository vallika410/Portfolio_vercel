import Image from "next/image"
import { ArrowDownToLine, ArrowRight, ArrowUpRight, Boxes, CreditCard, GitMerge, Timer, UserPlus } from "lucide-react"
import ProjectPreview from "@/components/ProjectPreview"
import ThemeToggle from "@/components/ThemeToggle"
import "./portfolio.css"

const nav = [
  ["Work", "#experience"],
  ["Projects", "#projects"],
  ["About", "#about"],
  ["Contact", "#contact"],
]

const elasWork = [
  {
    title: "Stripe billing",
    icon: CreditCard,
    body: "Built Stripe billing across the UI and API, including subscription changes, prorated checkout, seat limits, and billing-based access. Replaced per-company Stripe calls with a batch status API.",
  },
  {
    title: "Company onboarding",
    icon: UserPlus,
    body: "Moved setup from individual users to company accounts so new teammates can join without restarting onboarding. Led the redesign through production, migrated login and signup, and consolidated authentication across services.",
  },
  {
    title: "QuickBooks and ADP integrations",
    icon: GitMerge,
    body: "Rebuilt frontend and backend workflows for QuickBooks and ADP, including data mapping and sync. Built QuickBooks screens for invoices, bills, vendors, and customers, and added scheduled Yardi-to-QuickBooks syncs.",
  },
  {
    title: "Timesheets and approvals",
    icon: Timer,
    body: "Shipped hours-only and clock-time entry, break validation, and manager approval workflows. Tested AI-assisted time entry against the same validation rules.",
  },
]

const previousRoles = [
  ["Kingston Technologies · Capital One", "May–Oct 2025", "Modernized financial systems with Django REST microservices and improved PostgreSQL query performance by about 30% through indexing and query tuning."],
  ["Community Dreams Foundation", "Oct 2024–May 2025", "Built account and payment flows for a digital banking platform. Improved page load times by about 25% and built Node.js services for authentication and transactions."],
  ["Infosys · Westpac", "Nov 2019–Dec 2021", "Built transaction reporting for a banking platform. Improved frontend performance by over 30% through code splitting, lazy loading, and memoization."],
]

type Project = {
  name: string
  title: string
  description: string
  stack: string
  repo?: string
  preview: { src: string; alt: string; kind: "screenshot" | "diagram" }
}

const projects: Project[] = [
  {
    name: "Waymark",
    title: "Travel comparison prototype",
    description: "Built a React interface and Go API to compare two stays by nearby food and essentials. Includes an offline demo and provider adapters tested with simulated responses.",
    stack: "React, TypeScript, Go, REST",
    preview: {
      src: "/projects/waymark.webp",
      kind: "screenshot",
      alt: "Waymark demo showing two selected San Francisco stays and a comparison of nearby food and essentials",
    },
  },
  {
    name: "Pulse",
    title: "Paper-trading dashboard",
    description: "Simulated trades, streaming prices, and a portfolio that tracks positions and profit and loss in real time.",
    stack: "Flask, PostgreSQL, Redis, WebSocket",
    repo: "Pulse",
    preview: {
      src: "/projects/pulse.webp",
      kind: "screenshot",
      alt: "Pulse demo trading dashboard showing a price chart, market overview, and an order ticket",
    },
  },
  {
    name: "Cadence",
    title: "Issue tracker",
    description: "Multi-workspace issue tracking with a drag-and-drop Kanban board and authorization enforced in each GraphQL resolver.",
    stack: "Next.js, TypeScript, GraphQL, Prisma",
    repo: "Cadence",
    preview: {
      src: "/projects/cadence.webp",
      kind: "screenshot",
      alt: "Cadence demo Kanban board with sample issues grouped by backlog, to do, in progress, and done",
    },
  },
  {
    name: "Conduit",
    title: "Digital wallet and ledger",
    description: "Go microservices for double-entry transactions, with row locking and Redis-backed idempotency to protect balances during retries.",
    stack: "Go, gRPC, PostgreSQL, Redis",
    repo: "Conduit",
    preview: {
      src: "/projects/conduit.webp",
      kind: "diagram",
      alt: "Conduit architecture: the REST gateway routes gRPC calls to account and ledger services. PostgreSQL stores balances and ledger records, and Redis stores idempotency keys.",
    },
  },
  {
    name: "Coffer",
    title: "Digital banking API",
    description: "Banking API with atomic transfers, a double-entry ledger, and deterministic locking for concurrent transfers.",
    stack: "Java, Spring Boot, PostgreSQL, Flyway",
    repo: "Coffer",
    preview: {
      src: "/projects/coffer.webp",
      kind: "diagram",
      alt: "Coffer architecture: REST requests flow through the Spring controller, account service, and JPA repository to PostgreSQL. Transfers lock both account rows and write both ledger entries in one transaction.",
    },
  },
  {
    name: "Haven",
    title: "E-commerce storefront",
    description: "A storefront with persistent carts, server-side checkout, product administration, and S3 image uploads.",
    stack: "React, Node.js, MongoDB, AWS S3",
    repo: "haven",
    preview: {
      src: "/projects/haven.webp",
      kind: "screenshot",
      alt: "Haven demo storefront homepage showing featured product photos and prices",
    },
  },
]

const skills = [
  ["Frontend", "React, Next.js, TypeScript, Material UI, Storybook, Chromatic, Module Federation"],
  ["Backend", "Python, Go, Java, FastAPI, Django REST, Spring Boot, Node.js, gRPC, Stripe"],
  ["Data and infrastructure", "PostgreSQL, Redis, Docker, Kubernetes, AWS, CI/CD, Prometheus"],
  ["AI and testing", "LangGraph, LangChain, Jest, React Testing Library, pytest, visual regression"],
]

const education = [
  ["M.S. in Systems Engineering", "University of Maryland, Baltimore County", "2024"],
  ["M.Tech. in Mining Engineering", "National Institute of Technology, Rourkela", "2019"],
  ["B.Tech. in Civil Engineering", "Mahatma Gandhi Institute of Technology, JNTUH", "2017"],
]

const credentials = [
  ["AWS Certified Developer – Associate", "Amazon Web Services", "/Associate.png", "https://www.credly.com/badges/aca6ea2c-aaa9-48a8-b2ba-5bb24f93e9e8/linked_in_profile"],
  ["AWS Certified Cloud Practitioner", "Amazon Web Services", "/CloudPrac.png", "https://www.credly.com/badges/2210ec03-c04b-4b10-a267-3c1a2f36fca7/linked_in_profile"],
  ["Project Management Professional (PMP)", "Project Management Institute", "/PMP.png", "https://www.credly.com/badges/e3902422-1b14-44a3-a455-35395d46c6e9/linked_in_profile"],
  ["Certified ScrumMaster (CSM)", "Scrum Alliance · Expired September 2026", "/Scrum.png", "https://bcert.me/bc/html/show-badge.html?b=krjrphlv"],
]

export default function Home() {
  return (
    <div className="portfolio" id="home">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="portfolio-header">
        <div className="portfolio-wrap portfolio-nav">
          <a className="portfolio-name" href="#home">Pravallika Annapareddy</a>
          <nav aria-label="Main navigation">
            {nav.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main id="main" className="portfolio-wrap">
        <section className="portfolio-hero" aria-labelledby="hero-title">
          <div>
            <p className="portfolio-label">Full-stack software engineer</p>
            <h1 id="hero-title">Pravallika<br />Annapareddy<span>.</span></h1>
            <p className="portfolio-intro">
              At ELAS, I built Stripe billing across the UI and API, led company onboarding and authentication changes,
              and rebuilt accounting and payroll integrations. I build React and TypeScript interfaces backed by APIs and data pipelines.
            </p>
            <div className="portfolio-actions">
              <a className="portfolio-button portfolio-button-primary" href="#experience">See my work <ArrowRight size={17} aria-hidden="true" /></a>
              <a className="portfolio-button" href="/Pravallika_Resume.pdf">Résumé <ArrowDownToLine size={17} aria-hidden="true" /></a>
            </div>
          </div>
          <aside className="portfolio-snapshot" aria-label="Experience in numbers">
            <p className="portfolio-label">Work in numbers</p>
            <dl>
              <div><dt>Years in software development</dt><dd>4+</dd></div>
              <div><dt>ELAS tickets shipped to production</dt><dd>175</dd></div>
              <div><dt>Shared React components</dt><dd>16</dd></div>
              <div><dt>Modules using the library</dt><dd>4</dd></div>
            </dl>
            <p>ELAS figures reflect the September 2026 review.</p>
          </aside>
        </section>

        <section className="portfolio-section" id="experience" aria-labelledby="work-title">
          <header className="section-heading">
            <p className="portfolio-label">Experience</p>
            <h2 id="work-title">What I built at ELAS</h2>
            <p>Front-End Developer · October 2025 to present</p>
          </header>
          <div className="work-grid">
            {elasWork.map(({ title, icon: Icon, body }) => (
              <article className="portfolio-card work-card" key={title}>
                <Icon size={22} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
          <article className="featured-library" id="shared-react-library" aria-labelledby="library-title">
            <header>
              <div className="featured-library-icon"><Boxes size={24} aria-hidden="true" /></div>
              <p className="portfolio-label">Featured case study</p>
              <h3 id="library-title">A shared React library for four ELAS modules</h3>
              <p>My role: built, documented, and versioned the shared UI library.</p>
            </header>
            <div className="library-story">
              <div>
                <h4>The problem</h4>
                <p>Teams working on independently deployed micro-frontends were rebuilding the same tables, dialogs, and form controls. Each copy gave teams another implementation to maintain.</p>
              </div>
              <div>
                <h4>What I built</h4>
                <p>I packaged reusable components in a versioned library and documented them in Storybook. I added Chromatic visual regression tests and automated publishing, and aligned React and Material UI versions across the micro-frontends.</p>
              </div>
              <div>
                <h4>What shipped</h4>
                <p>CRM, Onboarding, Integrations, and Timesheets adopted the library. It had <strong>16 production UI components</strong> by the September 2026 review, including data tables, dropdowns, dialogs, and a module switcher.</p>
              </div>
            </div>
          </article>
          <h3 className="previous-title">Earlier engineering roles</h3>
          <ul className="role-list">
            {previousRoles.map(([company, period, body]) => (
              <li key={company}>
                <div><h4>{company}</h4><p>{period}</p></div>
                <p>{body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="portfolio-section" id="projects" aria-labelledby="projects-title">
          <header className="section-heading">
            <h2 id="projects-title">Selected projects</h2>
          </header>
          <div className="project-grid">
            {projects.map(({ name, title, description, stack, repo, preview }, index) => (
              <article className="portfolio-card project-card" key={name}>
                <ProjectPreview
                  name={name}
                  {...preview}
                  sizes={`(max-width: 592px) calc(100vw - 64px), (max-width: 1000px) 43vw, ${index < 2 ? "min(43vw, 530px)" : "min(22vw, 260px)"}`}
                />
                <p className="portfolio-label">{title}</p>
                <h3>{name}</h3>
                <p>{description}</p>
                <ul className="portfolio-tags" aria-label="Technologies">
                  {stack.split(", ").map((tech) => <li key={tech}>{tech}</li>)}
                </ul>
                {repo && <a className="project-source" href={`https://github.com/vallika410/${repo}`} aria-label={`View ${name} source on GitHub`}>
                  View source <ArrowUpRight size={16} aria-hidden="true" />
                </a>}
              </article>
            ))}
          </div>
        </section>

        <section className="portfolio-section" id="about" aria-labelledby="about-title">
          <header className="section-heading">
            <p className="portfolio-label">About</p>
            <h2 id="about-title">How I work</h2>
            <p>I’ve worked on enterprise SaaS and financial systems. I take features from API design and implementation through testing, deployment, and production support.</p>
          </header>
          <div id="skills" className="background-grid">
            {skills.map(([title, stack]) => (
              <div className="portfolio-card" key={title}><h3>{title}</h3><p>{stack}</p></div>
            ))}
          </div>
          <div className="credentials-grid">
            <section id="education" aria-labelledby="education-title">
              <h3 id="education-title">Education</h3>
              <ul>
                {education.map(([degree, school, year]) => (
                  <li key={degree}><strong>{degree}</strong><p>{school} · {year}</p></li>
                ))}
              </ul>
            </section>
            <section id="certifications" aria-labelledby="certifications-title">
              <h3 id="certifications-title">Certifications</h3>
              <ul>
                {credentials.map(([title, issuer, image, href]) => (
                  <li key={title}>
                    <a className="credential" href={href}>
                      <Image src={image} alt="" width={34} height={34} />
                      <span><strong>{title}</strong><span>{issuer}</span></span>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </section>

        <section className="portfolio-section portfolio-contact" id="contact" aria-labelledby="contact-title">
          <div>
            <p className="portfolio-label">Contact</p>
            <h2 id="contact-title">Get in touch</h2>
            <a href="mailto:pravalika.ed@gmail.com">pravalika.ed@gmail.com</a>
            <a href="tel:+16673546625">+1 (667) 354-6625</a>
          </div>
          <div className="portfolio-actions">
            <a className="portfolio-button" href="https://www.linkedin.com/in/pravallika797">LinkedIn <ArrowUpRight size={16} aria-hidden="true" /></a>
            <a className="portfolio-button" href="https://github.com/vallika410">GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </section>
      </main>

      <footer className="portfolio-wrap portfolio-footer">
        <span>Pravallika Annapareddy</span>
        <a href="#home">Back to top <ArrowUpRight size={14} aria-hidden="true" /></a>
      </footer>
    </div>
  )
}
