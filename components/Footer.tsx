"use client"

import { motion } from "framer-motion"

export default function Footer() {
  return (
    <footer className="border-t border-border/50 py-12 px-6 lg:px-8 bg-muted/10 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-sm text-muted-foreground"
        >
          © {new Date().getFullYear()} Pravallika Annapareddy. All rights reserved.
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="flex gap-8"
        >
          <motion.a
            href="https://www.linkedin.com/in/pravallika797"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="text-sm text-muted-foreground hover:text-primary transition-colors font-medium"
          >
            LinkedIn
          </motion.a>
          <motion.a
            href="https://github.com/vallika410"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="text-sm text-muted-foreground hover:text-primary transition-colors font-medium"
          >
            GitHub
          </motion.a>
          <motion.a
            href="mailto:pravalika.ed@gmail.com"
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="text-sm text-muted-foreground hover:text-primary transition-colors font-medium"
          >
            Email
          </motion.a>
        </motion.div>
      </div>
    </footer>
  )
}
