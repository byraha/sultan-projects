"use client"

import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import ScrollReveal from "@/components/shared/ScrollReveal"

interface CTASectionProps {
  title: string
  description?: string
  primaryCta?: { text: string; href: string }
  secondaryCta?: { text: string; href: string }
}

export default function CTASection({
  title,
  description,
  primaryCta,
  secondaryCta,
}: CTASectionProps) {
  return (
    <section className="py-24 md:py-32 border-t border-gray-800/60">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <ScrollReveal className="max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            {title}
          </h2>
          {description && (
            <p className="text-gray-500 mb-8 leading-relaxed">{description}</p>
          )}
          <div className="flex flex-col sm:flex-row gap-4">
            {primaryCta && (
              <Button variant="default" className="bg-blue-600 hover:bg-blue-500 text-base" asChild>
                <a href={primaryCta.href}>
                  {primaryCta.text}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
            )}
            {secondaryCta && (
              <Button variant="outline" className="text-base border-gray-700" asChild>
                <a href={secondaryCta.href}>{secondaryCta.text}</a>
              </Button>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
