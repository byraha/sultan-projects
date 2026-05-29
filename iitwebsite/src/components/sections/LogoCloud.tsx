"use client"

import { motion } from "framer-motion"
import AnimatedSection from "@/components/shared/AnimatedSection"

const logos = [
  "Microsoft Azure",
  "Amazon Web Services",
  "Google Cloud",
  "Cisco",
  "Fortinet",
  "Palo Alto",
  "Kubernetes",
  "Docker",
]

export default function LogoCloud() {
  return (
    <AnimatedSection className="py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground text-center mb-10">
          Trusted Technology Partners
        </p>
        <div className="relative overflow-hidden">
          <div className="flex gap-12 items-center justify-center flex-wrap">
            {logos.map((logo, index) => (
              <motion.div
                key={logo}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center justify-center"
              >
                <span className="text-sm font-semibold text-muted-foreground/60 hover:text-muted-foreground transition-colors whitespace-nowrap tracking-tight">
                  {logo}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  )
}
