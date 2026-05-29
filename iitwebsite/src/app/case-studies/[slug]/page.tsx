"use client"

import { useParams, notFound } from "next/navigation"
import { ArrowLeft, TrendingUp, Clock, Users, ArrowRight, CheckCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import CTASection from "@/components/sections/CTASection"
import { caseStudies } from "@/data/case-studies"
import Link from "next/link"

export default function CaseStudyDetailPage() {
  const params = useParams()
  const slug = params.slug as string

  const study = caseStudies.find((s) => s.slug === slug)
  if (!study) notFound()

  return (
    <>
      <section className="py-16 border-b border-gray-800/60 bg-gray-900/20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <Link href="/case-studies" className="inline-flex items-center text-sm text-gray-500 hover:text-blue-400 transition-colors mb-8">
            <ArrowLeft className="h-4 w-4 mr-2" />
            All Case Studies
          </Link>
          <Badge className="mb-4">{study.industry}</Badge>
          <h1 className="text-3xl lg:text-4xl font-bold tracking-tight mb-2">{study.title}</h1>
          <p className="text-gray-500 mb-8">{study.client}</p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            {study.outcomes.map((outcome) => (
              <div key={outcome.metric} className="text-center p-4 rounded-lg border border-gray-800 bg-card">
                <p className="text-2xl font-bold text-blue-400">{outcome.value}</p>
                <p className="text-xs text-gray-500">{outcome.metric}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-1.5"><Users className="h-4 w-4" /> {study.client}</span>
            <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" /> {study.timeline}</span>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-lg font-bold mb-3">The Challenge</h2>
                <p className="text-gray-500 leading-relaxed">{study.problem}</p>
              </div>
              <div>
                <h2 className="text-lg font-bold mb-3">Our Approach</h2>
                <p className="text-gray-500 leading-relaxed">{study.approach}</p>
              </div>
              <div>
                <h2 className="text-lg font-bold mb-3">The Solution</h2>
                <p className="text-gray-500 leading-relaxed">{study.solution}</p>
              </div>
              <div>
                <h2 className="text-lg font-bold mb-4">Key Results</h2>
                <div className="space-y-3">
                  {study.outcomes.map((outcome) => (
                    <div key={outcome.metric} className="flex items-start gap-3">
                      <TrendingUp className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-blue-400">{outcome.value} {outcome.metric}</p>
                        {outcome.description && <p className="text-sm text-gray-500">{outcome.description}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-lg border border-gray-800 bg-card p-5">
                <h3 className="font-semibold mb-3">Technologies Used</h3>
                <div className="flex flex-wrap gap-1.5">
                  {study.tools.map((tool) => (
                    <Badge key={tool} variant="secondary" className="text-xs">{tool}</Badge>
                  ))}
                </div>
              </div>
              <div className="rounded-lg border border-gray-800 bg-card p-5">
                <h3 className="font-semibold mb-3">Project Details</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Client</span>
                    <span>{study.client}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Industry</span>
                    <span>{study.industry}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Timeline</span>
                    <span>{study.timeline}</span>
                  </div>
                </div>
              </div>
              <div className="rounded-lg border border-gray-800 bg-card p-5">
                <h3 className="font-semibold mb-3">Related Services</h3>
                <div className="space-y-2">
                  <Link href="/cloud-solutions" className="flex items-center justify-between text-sm text-gray-400 hover:text-blue-400 transition-colors group py-1">
                    Cloud Solutions
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link href="/cybersecurity" className="flex items-center justify-between text-sm text-gray-400 hover:text-blue-400 transition-colors group py-1">
                    Cybersecurity
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link href="/devops-infrastructure" className="flex items-center justify-between text-sm text-gray-400 hover:text-blue-400 transition-colors group py-1">
                    DevOps & Infrastructure
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to Achieve Similar Results?"
        description="Let's discuss how we can transform your infrastructure."
        primaryCta={{ text: "Book a Consultation", href: "/consultation" }}
      />
    </>
  )
}
