"use client"

import { CheckCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import PageHeader from "@/components/sections/PageHeader"
import CTASection from "@/components/sections/CTASection"
import AnimatedSection from "@/components/shared/AnimatedSection"
import StaggerContainer from "@/components/shared/StaggerContainer"
import ScrollReveal from "@/components/shared/ScrollReveal"
import { industries } from "@/data/industries"
import * as icons from "lucide-react"
import { LucideIcon } from "lucide-react"

const iconMap: Record<string, LucideIcon> = icons as any

export default function IndustriesPage() {
  return (
    <>
      <PageHeader
        badge="Industries"
        title="Solutions Built for Your Industry"
        description="Tailored technology solutions that address the specific challenges of your industry — from healthcare compliance to retail multi-site networking."
        cta={{ text: "Talk to an Industry Expert", href: "/consultation" }}
      />

      <AnimatedSection className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {industries.map((industry) => {
              const Icon = iconMap[industry.icon] || icons.Building2
              return (
                <ScrollReveal key={industry.id}>
                  <div className="rounded-lg border border-gray-800 bg-card p-6 hover:border-gray-600 transition-colors h-full flex flex-col">
                    <div className="h-10 w-10 rounded-lg bg-blue-500/10 flex items-center justify-center mb-4">
                      <Icon className="h-5 w-5 text-blue-400" />
                    </div>
                    <h3 className="font-semibold mb-2">{industry.title}</h3>
                    <p className="text-sm text-gray-500 mb-4 flex-1">{industry.description}</p>
                    <div className="space-y-2 mb-4">
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Challenges</p>
                      {industry.challenges.map((c) => (
                        <div key={c} className="flex items-start gap-2">
                          <div className="h-1 w-1 rounded-full bg-red-400 mt-2 shrink-0" />
                          <span className="text-sm text-gray-400">{c}</span>
                        </div>
                      ))}
                    </div>
                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold text-blue-400 uppercase tracking-wider">Our Solutions</p>
                      {industry.solutions.map((s) => (
                        <div key={s} className="flex items-start gap-2">
                          <CheckCircle className="h-3.5 w-3.5 text-blue-400 mt-0.5 shrink-0" />
                          <span className="text-sm text-gray-400">{s}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              )
            })}
          </StaggerContainer>
        </div>
      </AnimatedSection>

      <CTASection
        title="Not Seeing Your Industry?"
        description="Every industry has unique technology challenges. Let's discuss yours."
        primaryCta={{ text: "Contact Our Team", href: "/contact" }}
      />
    </>
  )
}
