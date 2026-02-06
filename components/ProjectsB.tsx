"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

const projects = [
  {
    title: "E-Commerce Platform Clone",
    description:
      "Full-featured e-commerce platform with secure checkout, JWT authentication, admin dashboard, and S3 image uploads. Built with modern stack for scalability and performance.",
    tech: ["React", "Node.js", "MongoDB", "AWS S3", "Docker", "JWT"],
    link: "#",
    color: "from-primary/20 to-primary/5",
    icon: "M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z",
    size: "large", // Takes 2 columns
  },
  {
    title: "Stock Trading Dashboard",
    description:
      "Real-time stock trading platform with live trade execution, visual dashboards, WebSocket integration, and PostgreSQL backend. Deployed using Docker Compose on EC2 with Prometheus monitoring.",
    tech: ["Flask", "PostgreSQL", "Redis", "WebSocket", "Docker", "Prometheus"],
    link: "#",
    color: "from-accent/20 to-accent/5",
    icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
    size: "large", // Takes 2 columns
  },
  {
    title: "Portfolio Website",
    description:
      "High-performance personal portfolio built with Next.js featuring server-side rendering, dynamic routing, and SEO optimization.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    link: "#",
    color: "from-chart-3/20 to-chart-3/5",
    icon: "M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9",
    size: "small",
  },
]

export default function ProjectsB() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="projects" ref={ref} className="py-40 px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="space-y-16"
        >
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary/15 to-accent/15 border border-primary/20 text-primary rounded-full text-sm font-bold mb-6 shadow-lg shadow-primary/10"
            >
              Featured Work
            </motion.div>
            <h2 className="text-6xl lg:text-7xl font-black text-foreground mb-6">
              Projects that <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">make impact</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              A selection of my recent work showcasing design and development excellence
            </p>
          </div>

          {/* Bento Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 auto-rows-[400px]">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.15, duration: 0.7, type: "spring", stiffness: 80 }}
                className={`group relative ${project.size === "large" ? "lg:col-span-2" : "lg:col-span-1"} ${
                  project.size === "large" ? "lg:row-span-1" : "lg:row-span-1"
                }`}
              >
                {/* Floating animation wrapper */}
                <motion.div
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.5,
                  }}
                  whileHover={{ y: -18, scale: 1.01 }}
                  className="h-full"
                >
                  {/* Glow effect */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${project.color} rounded-[2rem] blur-3xl opacity-0 group-hover:opacity-80 transition-all duration-700`}
                    initial={{ scale: 0.9 }}
                    whileHover={{ scale: 1.15 }}
                    transition={{ duration: 0.7 }}
                  />
                  
                  {/* Card */}
                  <div className={`relative h-full flex flex-col bg-card/90 backdrop-blur-2xl border-2 border-border/50 rounded-[2rem] p-8 lg:p-10 hover:border-primary/50 hover:bg-card transition-all duration-500 shadow-2xl hover:shadow-3xl overflow-hidden`}>
                    {/* Gradient overlay on hover */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                    
                    <div className="relative z-10 flex flex-col h-full">
                      {/* Icon */}
                      <div className="flex items-start mb-6">
                        <motion.div
                          whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.15 }}
                          transition={{ duration: 0.5 }}
                          className={`w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-br ${project.color} rounded-3xl flex items-center justify-center shadow-2xl group-hover:shadow-primary/40 transition-shadow border-2 border-white/10`}
                        >
                          <svg className="w-9 h-9 lg:w-11 lg:h-11 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d={project.icon} />
                          </svg>
                        </motion.div>
                      </div>

                      {/* Content */}
                      <div className="flex-1 space-y-4">
                        <h3 className="text-3xl lg:text-4xl font-black text-foreground group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-accent group-hover:bg-clip-text group-hover:text-transparent transition-all duration-500">
                          {project.title}
                        </h3>
                        <p className="text-base lg:text-lg text-muted-foreground leading-relaxed group-hover:text-foreground/80 transition-colors">
                          {project.description}
                        </p>
                      </div>

                      {/* Tech Stack */}
                      <div className="flex flex-wrap gap-2.5 pt-6 mt-auto">
                        {project.tech.map((tech, techIndex) => (
                          <motion.span
                            key={tech}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ delay: index * 0.1 + techIndex * 0.05 }}
                            whileHover={{ scale: 1.15, y: -3 }}
                            className="px-4 py-2 text-sm bg-background/80 backdrop-blur-sm text-foreground rounded-xl border border-border/50 font-bold hover:border-primary/50 hover:bg-primary/10 hover:text-primary transition-all cursor-default shadow-md"
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Call to action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8 }}
            className="text-center pt-8"
          >
            <motion.a
              href="https://github.com/vallika410"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-2xl font-bold text-lg shadow-2xl shadow-primary/30 hover:shadow-3xl hover:shadow-primary/40 transition-all"
            >
              View all projects on GitHub
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
