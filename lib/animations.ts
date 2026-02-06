import type { Transition, Variants } from "framer-motion"

// Shared spring configuration for consistent animations
export const springConfig: Transition = {
  type: "spring",
  stiffness: 400,
  damping: 17,
}

export const smoothSpring: Transition = {
  type: "spring",
  stiffness: 260,
  damping: 20,
}

export const bounceSpring: Transition = {
  type: "spring",
  stiffness: 500,
  damping: 15,
}

// Common animation variants
export const fadeIn: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
}

export const fadeInUp: Variants = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 30 },
}

export const fadeInDown: Variants = {
  initial: { opacity: 0, y: -30 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -30 },
}

export const scaleIn: Variants = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.8 },
}

export const slideInLeft: Variants = {
  initial: { opacity: 0, x: -50 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -50 },
}

export const slideInRight: Variants = {
  initial: { opacity: 0, x: 50 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 50 },
}

// Stagger children animation
export const staggerContainer: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

// Hover effects
export const hoverScale = {
  scale: 1.05,
  y: -4,
}

export const hoverLift = {
  y: -8,
  scale: 1.02,
}

export const tapScale = {
  scale: 0.95,
}

// Utility to check if user prefers reduced motion
export const shouldReduceMotion = () => {
  if (typeof window === "undefined") return false
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

// Get appropriate transition based on reduced motion preference
export const getTransition = (transition: Transition = springConfig): Transition => {
  if (shouldReduceMotion()) {
    return { duration: 0.01 }
  }
  return transition
}

// Get appropriate variants based on reduced motion preference
export const getVariants = (variants: Variants): Variants => {
  if (shouldReduceMotion()) {
    return {
      initial: { opacity: 1 },
      animate: { opacity: 1 },
      exit: { opacity: 1 },
    }
  }
  return variants
}
