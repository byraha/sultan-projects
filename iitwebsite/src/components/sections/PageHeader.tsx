"use client"

import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import ScrollReveal from "@/components/shared/ScrollReveal"

interface PageHeaderProps {
  title: string
  description: string
  badge?: string
  cta?: { text: string; href: string }
}

export default function PageHeader({
  title,
  description,
  badge,
  cta,
}: PageHeaderProps) {
  return (
    <section className="pt-36 pb-16 md:pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl">
          {badge && (
            <ScrollReveal>
              <span className="inline-flex items-center rounded-full border border-blue-500/20 bg-blue-500/5 px-3 py-1 text-xs font-medium text-blue-400 mb-6">
                {badge}
              </span>
            </ScrollReveal>
          )}
          <ScrollReveal delay={0.1}>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight mb-6">
              {title}
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-lg text-gray-500 leading-relaxed mb-8">
              {description}
            </p>
          </ScrollReveal>
          {cta && (
            <ScrollReveal delay={0.3}>
              <Button variant="default" className="bg-blue-600 hover:bg-blue-500" asChild>
                <a href={cta.href}>
                  {cta.text}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </ScrollReveal>
          )}
        </div>
      </div>
    </section>
  )
}
