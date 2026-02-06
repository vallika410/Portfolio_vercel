"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"

const certifications = [
  {
    title: "Scrum Master Certification",
    issuer: "Scrum Alliance, Inc.",
    date: "Valid through 2026",
    link: "https://bcert.me/bc/html/show-badge.html?b=krjrphlv",
    image: "/Scrum.png",
  },
  {
    title: "Project Management Professional (PMP)",
    issuer: "PMI",
    date: "Valid through 2028",
    link: "https://www.credly.com/badges/e3902422-1b14-44a3-a455-35395d46c6e9/linked_in_profile",
    image: "/PMP.png",
  },
  {
    title: "AWS Certified Developer – Associate",
    issuer: "Amazon Web Services",
    date: "Valid through 2028",
    link: "https://www.credly.com/badges/aca6ea2c-aaa9-48a8-b2ba-5bb24f93e9e8/linked_in_profile",
    image: "/Associate.png",
  },
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "Valid through 2028",
    link: "https://www.credly.com/badges/2210ec03-c04b-4b10-a267-3c1a2f36fca7/linked_in_profile",
    image: "/CloudPrac.png",
  },
]

export default function Certifications() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="certifications" ref={ref} className="py-24 lg:py-28 px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="space-y-10"
        >
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6"
            >
              Certifications
            </motion.div>
            <h2 className="text-5xl lg:text-6xl font-bold text-foreground mb-4 text-balance">
              Licenses and certifications
            </h2>
            <p className="text-lg text-muted-foreground">Industry-recognized certifications and achievements</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.15, duration: 0.6, type: "spring", stiffness: 100 }}
                className="relative"
              >
                {/* Floating animation wrapper */}
                <motion.div
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.3,
                  }}
                  className="h-full"
                >
                  <motion.a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -8, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="group relative block cursor-pointer h-full"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-accent/20 to-primary/30 rounded-[2rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="relative bg-gradient-to-br from-card via-card to-card/80 backdrop-blur-sm border-2 border-border/50 rounded-[2rem] p-8 group-hover:border-primary/50 transition-all duration-300 shadow-xl hover:shadow-3xl hover:shadow-primary/10 overflow-hidden h-full">
                  {/* Top gradient bar - same as Impact by numbers */}
                  <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-primary via-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-t-[2rem]" />
                  {/* Decorative circle - same as Impact by numbers */}
                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="flex items-center gap-6">
                    <motion.div
                      whileHover={{ scale: 1.15, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                      className="flex-shrink-0 w-20 h-20 rounded-2xl flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 shadow-lg group-hover:shadow-xl"
                    >
                      <Image
                        src={cert.image}
                        alt={cert.title}
                        width={80}
                        height={80}
                        className="object-contain"
                      />
                    </motion.div>
                    <div className="flex-1 space-y-2">
                      <h3 className="text-xl font-bold text-foreground group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-accent group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                        {cert.title}
                      </h3>
                      <p className="text-muted-foreground font-medium">{cert.issuer}</p>
                      <p className="text-sm text-muted-foreground flex items-center gap-2">
                        {cert.date}
                        <motion.svg
                          className="w-4 h-4 text-primary opacity-0 group-hover:opacity-100"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          initial={{ x: -4 }}
                          whileHover={{ x: 0 }}
                          transition={{ type: "spring", stiffness: 400 }}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </motion.svg>
                      </p>
                    </div>
                  </div>
                </div>
                  </motion.a>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
