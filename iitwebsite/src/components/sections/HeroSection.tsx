"use client"

import { ArrowRight, Shield, Calendar } from "lucide-react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import ParticleGrid from "@/components/shared/ParticleGrid"
import GradientText from "@/components/shared/GradientText"

interface HeroSectionProps {
  title: string
  subtitle?: string
  description?: string
  primaryCta?: { text: string; href: string }
  secondaryCta?: { text: string; href: string }
  tertiaryCta?: { text: string; href: string }
  showParticles?: boolean
  badge?: string
}

export default function HeroSection({
  title,
  subtitle,
  description,
  primaryCta,
  secondaryCta,
  tertiaryCta,
  showParticles = true,
  badge,
}: HeroSectionProps) {
  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden pt-24">
      {showParticles && <ParticleGrid />}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-background pointer-events-none" />
      <div className="absolute inset-0 bg-grid pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {badge && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-6"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
                <Shield className="h-3.5 w-3.5" />
                {badge}
              </span>
            </motion.div>
          )}

          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-sm font-medium uppercase tracking-widest text-primary mb-4"
            >
              {subtitle}
            </motion.p>
          )}

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6"
          >
            {title.includes("Enterprise") || title.includes("Built") ? (
              <>
                {title.split("Enterprise")[0]}
                <GradientText>Enterprise</GradientText>
                {title.includes("Enterprise") ? title.split("Enterprise")[1] : ""}
              </>
            ) : (
              title
            )}
          </motion.h1>

          {description && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed"
            >
              {description}
            </motion.p>
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            {primaryCta && (
              <Button
                variant="default"
                size="xl"
                className="group text-base"
                asChild
              >
                <a href={primaryCta.href}>
                  {primaryCta.text}
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
            )}
            {secondaryCta && (
              <Button
                variant="outline"
                size="xl"
                className="text-base border-primary/30 hover:border-primary/60"
                asChild
              >
                <a href={secondaryCta.href}>
                  <Calendar className="mr-2 h-5 w-5" />
                  {secondaryCta.text}
                </a>
              </Button>
            )}
            {tertiaryCta && (
              <Button
                variant="ghost"
                size="xl"
                className="text-base text-muted-foreground hover:text-foreground"
                asChild
              >
                <a href={tertiaryCta.href}>
                  {tertiaryCta.text}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
            )}
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
    </section>
  )
}
