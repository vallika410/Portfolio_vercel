"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" ref={ref} className="py-24 lg:py-28 px-6 lg:px-8 bg-gradient-to-b from-background via-muted/20 to-background relative overflow-hidden">
      <div className="absolute inset-0 noise-overlay" />
      <div className="max-w-7xl mx-auto w-full relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="space-y-10"
        >
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left side - Heading */}
            <div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-bold mb-6"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
                About Me
              </motion.div>
              <h2 className="text-5xl lg:text-6xl font-black text-foreground leading-tight">
                Crafting{" "}
                <span className="relative inline-block">
                  <span className="relative z-10 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">digital experiences</span>
                  <svg className="absolute -bottom-2 left-0 w-full" height="12" viewBox="0 0 200 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2 8C50 4 100 2 198 8" stroke="url(#gradient)" strokeWidth="3" strokeLinecap="round"/>
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="oklch(var(--primary))" />
                        <stop offset="100%" stopColor="oklch(var(--accent))" />
                      </linearGradient>
                    </defs>
                  </svg>
                </span>
                {" "}that matter
              </h2>
              
              {/* Visual separator */}
              <div className="mt-8 flex items-center gap-3">
                <div className="h-1 w-24 bg-gradient-to-r from-primary via-accent to-primary rounded-full" />
                <span className="text-sm font-bold text-primary uppercase tracking-wider">3+ Years Experience</span>
              </div>
            </div>

            {/* Right side - Content */}
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="space-y-5"
              >
                {/* Intro paragraph - larger, standout */}
                <p className="text-2xl font-bold text-foreground leading-relaxed">
                  Full-Stack Software Developer specializing in <span className="text-primary">system design</span>, <span className="text-accent">API architecture</span>, and <span className="text-primary">security best practices</span> across SaaS and FinTech platforms.
                </p>
                
                {/* Skills paragraph - consistent style */}
                <p className="text-lg text-foreground/80 leading-relaxed">
                  My expertise spans <strong className="font-bold text-foreground">frontend development</strong> with React, Next.js, Redux, and TypeScript · <strong className="font-bold text-foreground">backend & microservices</strong> using FastAPI, Flask, Spring Boot, Node.js, and Go · <strong className="font-bold text-foreground">AI-powered solutions</strong> with LangChain, LangGraph, and LLM orchestration.
                </p>
                
                {/* Leadership paragraph - consistent style */}
                <p className="text-lg text-foreground/80 leading-relaxed">
                  <strong className="font-bold text-foreground">Technical leadership</strong> driving cross-functional collaboration, mentoring engineers, conducting code reviews, and translating complex business requirements into scalable solutions with measurable impact.
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
