"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

const skillCategories = [
  {
    title: "Languages",
    skills: ["Java", "Python", "Go (Golang)", "JavaScript (ES6+)", "TypeScript"],
    icon: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4",
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Frontend Technologies",
    skills: [
      "React.js",
      "Next.js",
      "Redux",
      "React Hooks",
      "React Router",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Material UI",
      "Bootstrap",
    ],
    icon: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "Backend Technologies",
    skills: ["Node.js", "Express.js", "FastAPI", "Flask", "Spring Boot", "Django REST", "Microservices", "GraphQL", "WebSocket", "OAuth 2.0"],
    icon: "M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01",
    color: "from-green-500 to-emerald-500",
  },
  {
    title: "DevOps & Cloud",
    skills: ["AWS (S3, EC2, Lambda, CloudFront, IAM, VPC)", "Docker", "Kubernetes", "CI/CD", "GitHub Actions", "Jenkins", "Azure", "GCP"],
    icon: "M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z",
    color: "from-orange-500 to-red-500",
  },
  {
    title: "Databases & Caching",
    skills: ["MongoDB", "PostgreSQL", "MySQL", "Redis"],
    icon: "M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4",
    color: "from-yellow-500 to-amber-500",
  },
  {
    title: "Testing & Quality",
    skills: ["Jest", "React Testing Library", "Mocha", "PyTest", "TDD", "Code Reviews", "Performance Optimization"],
    icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
    color: "from-teal-500 to-cyan-500",
  },
  {
    title: "Tools & Methodologies",
    skills: ["Git", "GitHub", "Jira", "Confluence", "Agile (Scrum)", "System Design", "Technical Leadership"],
    icon: "M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4",
    color: "from-indigo-500 to-blue-500",
  },
  {
    title: "Monitoring & Observability",
    skills: ["Splunk", "Prometheus", "Grafana", "Langfuse", "Production Troubleshooting"],
    icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
    color: "from-pink-500 to-rose-500",
  },
  {
    title: "AI Technologies",
    skills: ["LangChain", "LangGraph", "LLM Orchestration", "Vector Search (pgvector)", "Anthropic Claude", "OpenAI GPT", "Google Gemini"],
    icon: "M13 10V3L4 14h7v7l9-11h-7z",
    color: "from-violet-500 to-purple-500",
  },
]

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="skills" ref={ref} className="py-24 lg:py-28 px-6 lg:px-8 bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="space-y-12"
        >
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary/10 text-primary rounded-full text-sm font-bold mb-6 border border-primary/20"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Skills & Technologies
            </motion.div>
            <h2 className="text-5xl lg:text-6xl font-black text-foreground mb-6 leading-tight">
              Technical{" "}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent bg-[length:200%_auto] animate-text-shimmer">
                  expertise
                </span>
              </span>
            </h2>
            <div className="flex items-center gap-4">
              <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent rounded-full" />
              <p className="text-lg text-muted-foreground font-medium">The tools and technologies I work with every day</p>
            </div>
          </div>

          <div className="space-y-6">
            {skillCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: index * 0.08, duration: 0.6 }}
              >
                {/* Floating animation wrapper */}
                <motion.div
                  animate={{
                    y: [0, -8, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.3,
                  }}
                  className="group"
                >
                  <div className="relative bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-sm border-2 border-border/50 rounded-[2rem] p-6 lg:p-8 group-hover:border-primary/50 transition-all duration-300 shadow-xl hover:shadow-3xl hover:shadow-primary/10 overflow-hidden">
                    {/* Top gradient bar - same as Impact by numbers */}
                    <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-primary via-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-t-[2rem]" />
                    {/* Decorative circle - same as Impact by numbers */}
                    <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-accent/20 to-primary/30 rounded-[2rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    
                    <div className="relative flex flex-col lg:flex-row lg:items-start gap-6">
                      {/* Category Title with Icon */}
                      <div className="lg:w-64 flex-shrink-0">
                        <div className="flex items-center gap-4">
                          <motion.div
                            whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.15 }}
                            transition={{ duration: 0.5 }}
                            className={`w-14 h-14 bg-gradient-to-br ${category.color} rounded-2xl flex items-center justify-center shadow-xl group-hover:shadow-2xl transition-shadow flex-shrink-0 relative`}
                          >
                            <div className="absolute inset-0 bg-white/20 rounded-2xl" />
                            <svg className="w-7 h-7 text-white relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                              <path strokeLinecap="round" strokeLinejoin="round" d={category.icon} />
                            </svg>
                          </motion.div>
                          <h3 className="text-xl lg:text-2xl font-black bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent group-hover:from-primary group-hover:to-accent transition-all duration-300">
                            {category.title}
                          </h3>
                        </div>
                      </div>
                      
                      {/* Skills */}
                      <div className="flex-1 flex flex-wrap gap-2.5">
                        {category.skills.map((skill, skillIndex) => (
                          <motion.span
                            key={skill}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ 
                              delay: index * 0.08 + skillIndex * 0.02, 
                              duration: 0.3,
                              type: "spring",
                              stiffness: 300,
                              damping: 20
                            }}
                            whileHover={{ scale: 1.08, y: -3 }}
                            whileTap={{ scale: 0.98 }}
                            className="px-4 py-2.5 text-sm font-semibold bg-gradient-to-br from-background to-muted/60 hover:from-primary/10 hover:to-accent/10 border border-border/40 hover:border-primary/50 rounded-xl text-foreground/80 hover:text-primary transition-all duration-200 cursor-default shadow-md hover:shadow-lg"
                          >
                            {skill}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
