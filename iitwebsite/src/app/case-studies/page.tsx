"use client"

import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import PageHeader from "@/components/sections/PageHeader"
import CTASection from "@/components/sections/CTASection"
import StaggerContainer from "@/components/shared/StaggerContainer"
import { caseStudies } from "@/data/case-studies"
import Link from "next/link"

export default function CaseStudiesPage() {
  return (
    <>
      <PageHeader
        badge="Case Studies"
        title="Enterprise Success Stories"
        description="Real architecture, real deployments, real results. See how we've transformed infrastructure for India's leading enterprises."
        cta={{ text: "Book a Consultation", href: "/consultation" }}
      />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {caseStudies.map((study) => (
              <Link
                key={study.slug}
                href={`/case-studies/${study.slug}`}
                className="group rounded-lg border border-gray-800 bg-card p-6 hover:border-gray-600 transition-colors"
              >
                <p className="text-2xl font-bold text-blue-400 mb-2">{study.outcomes[0].value}</p>
                <h3 className="font-semibold mb-1 group-hover:text-blue-400 transition-colors">{study.title}</h3>
                <p className="text-xs text-gray-500 mb-2">{study.client}</p>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">{study.problem.slice(0, 100)}...</p>
                <div className="flex flex-wrap gap-1.5">
                  {study.tools.slice(0, 4).map((tool) => (
                    <span key={tool} className="text-xs text-gray-600 bg-gray-800/50 px-2 py-0.5 rounded">{tool}</span>
                  ))}
                </div>
              </Link>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <CTASection
        title="Want Results Like These?"
        description="Let's discuss how we can transform your infrastructure."
        primaryCta={{ text: "Book a Consultation", href: "/consultation" }}
      />
    </>
  )
}
