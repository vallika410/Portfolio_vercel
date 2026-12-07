"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

const experiences = [
  {
    role: "Front-End Developer",
    company: "ELAS Inc",
    location: "USA",
    period: "Oct 2025 – Present",
    description:
      "Architected and delivered multi-tenant enterprise SaaS platform with 6+ Next.js applications backed by FastAPI and Go microservices, supporting finance, operations, sales, admin, and analytics workflows.",
    achievements: [
      "Led a company-level onboarding redesign through production so additional users could join existing accounts without restarting setup. Migrated login and signup and consolidated authentication across services.",
      "Shipped timesheet entry and manager approval workflows, including hours-only and clock-time entry, start and break validation, and AI-assisted time entry.",
      "Built and versioned a shared React library with 16 production components adopted by four modules. Documented it in Storybook and added Chromatic visual regression testing and automated publishing.",
      "Led a React and Material UI major-version migration across a Module Federation platform and standardized design tokens across independently deployed applications.",
      "Implemented scalable Stripe billing lifecycle with subscription automation, webhook verification, and prorated upgrades/downgrades",
      "Established secure multi-tenant architecture with JWT authentication, RBAC, and database-level tenant isolation",
      "Led containerization using Docker, Kubernetes, and CI/CD pipelines improving release reliability and horizontal scalability",
      "Architected multi-agent AI assistant ('Artie') leveraging Anthropic Claude and OpenAI GPT with LangGraph orchestration to automate ERP onboarding and dashboard generation",
      "Developed AI-driven document processing pipeline converting multi-format data into React dashboards using vector search (pgvector), FastAPI, and Langfuse observability",
    ],
  },
  {
    role: "Software Developer",
    company: "Kingston Technologies (Client: Capital One)",
    location: "USA",
    period: "May 2025 – Oct 2025",
    description:
      "Modernized mission-critical financial systems by decomposing monolithic applications into Django REST–based microservices, significantly improving scalability and transaction processing reliability.",
    achievements: [
      "Drove ~30% improvement in PostgreSQL query performance through advanced query tuning with Python and SQLAlchemy",
      "Engineered high-throughput, low-latency services using Python Asyncio for trading and financial data pipelines",
      "Contributed to system design and development of distributed order management system for equities trading using Spring Boot",
      "Delivered hybrid Java-Python real-time pricing solution improving pricing accuracy through performance optimization",
      "Introduced Redis caching to improve system stability and reduce database load during peak market conditions",
      "Strengthened observability through AWS Lambda, Prometheus metrics, and Grafana dashboards for production troubleshooting",
    ],
  },
  {
    role: "Software Developer",
    company: "Community Dreams Foundation",
    location: "USA",
    period: "Oct 2024 – May 2025",
    description:
      "Developed customer account and payment workflows for a digital banking platform supporting subscription-based services and secure financial transactions.",
    achievements: [
      "Built high-performance, responsive UIs using React.js, reducing page load times by ~25% through performance optimization",
      "Designed backend services using Node.js handling authentication, transaction processing, and third-party financial integrations",
      "Improved backend scalability by introducing Redis-based caching for high-volume transactions using efficient data structures",
      "Led frontend integration with backend microservices through cross-functional collaboration for seamless user experiences",
      "Implemented OAuth 2.0 authentication and authorization flows, reducing security risks by ~30% while maintaining compliance",
      "Established end-to-end observability using ELK stack, achieving ~98% platform reliability through production troubleshooting",
    ],
  },
  {
    role: "Software Developer",
    company: "Infosys",
    location: "India",
    period: "Nov 2019 – Dec 2021",
    description:
      "Delivered core banking reporting application (TTR) for Westpac Group using React, Redux, and modern JavaScript, enabling analysts to monitor transactional thresholds.",
    achievements: [
      "Designed reusable, scalable React components using Hooks through system design principles, improving maintainability",
      "Integrated RESTful APIs using Axios to support real-time transactional data flows between frontend and backend systems",
      "Improved frontend performance by over 30% through code splitting, lazy loading, and memoization using performance optimization",
      "Implemented complex financial validation logic using data structures and algorithms, improving reporting accuracy",
      "Built comprehensive unit test coverage using Jest and React Testing Library, reducing production defects by ~25%",
      "Contributed to CI/CD automation using Jenkins and GitHub, enabling faster and more reliable deployments",
    ],
  },
]

export default function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="experience" ref={ref} className="py-24 lg:py-28 px-6 lg:px-8 bg-gradient-to-b from-background via-muted/10 to-background relative overflow-hidden">
      <div className="absolute inset-0 noise-overlay" />
      <div className="max-w-5xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="space-y-12"
        >
          <div className="max-w-2xl mb-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary/15 to-accent/15 border border-primary/20 text-primary rounded-full text-sm font-bold mb-6"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Career Journey
            </motion.div>
            <h2 className="text-5xl lg:text-6xl font-black text-foreground mb-4 leading-tight">
              Professional <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">experience</span>
            </h2>
            <div className="flex items-center gap-4">
              <div className="h-1 w-16 bg-gradient-to-r from-primary to-accent rounded-full" />
              <p className="text-lg text-muted-foreground font-medium">
                Impactful roles and meaningful contributions
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.12, duration: 0.6 }}
                className="group"
              >
                <div className="relative bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-sm border-2 border-border/50 rounded-[2rem] p-8 group-hover:border-primary/50 transition-all duration-300 shadow-xl hover:shadow-3xl hover:shadow-primary/10 overflow-hidden">
                  {/* Top gradient bar - same as Impact by numbers */}
                  <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-primary via-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-t-[2rem]" />
                  {/* Decorative circle - same as Impact by numbers */}
                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-accent/20 to-primary/30 rounded-[2rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                  <div className="relative space-y-6">
                  <div className="flex items-start justify-between flex-wrap gap-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <h3 className="text-2xl lg:text-3xl font-black text-foreground group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-accent group-hover:bg-clip-text group-hover:text-transparent transition-all">
                          {exp.role}
                        </h3>
                        {exp.period.includes("Present") && (
                          <motion.span
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", stiffness: 200, delay: index * 0.15 + 0.3 }}
                            className="inline-flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/30 text-green-600 dark:text-green-400 rounded-full text-xs font-medium"
                          >
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                            </span>
                            Current Role
                          </motion.span>
                        )}
                      </div>
                      <p className="text-xl text-primary font-medium">{exp.company}</p>
                      <p className="text-sm text-muted-foreground mt-2 font-medium">{exp.period}</p>
                    </div>
                  </div>

                  <ul className="space-y-3">
                    <li className="flex gap-4 text-foreground/80 group/item hover:text-foreground transition-colors">
                      <span className="flex-shrink-0 w-2 h-2 rounded-full bg-gradient-to-r from-primary to-accent mt-2" />
                      <span className="leading-relaxed text-lg font-medium">{exp.description}</span>
                    </li>
                    {exp.achievements.map((achievement, i) => (
                      <li
                        key={i}
                        className="flex gap-4 text-muted-foreground group/item hover:text-foreground transition-colors"
                      >
                        <span className="flex-shrink-0 w-2 h-2 rounded-full bg-primary/70 mt-2 group-hover/item:bg-primary" />
                        <span className="leading-relaxed">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
