"use client"

import { MapPin, Clock, Briefcase, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import PageHeader from "@/components/sections/PageHeader"
import CTASection from "@/components/sections/CTASection"
import AnimatedSection from "@/components/shared/AnimatedSection"
import StaggerContainer from "@/components/shared/StaggerContainer"
import ScrollReveal from "@/components/shared/ScrollReveal"
import { careers } from "@/data/careers"

const perks = [
  "Competitive salary with ESOP eligibility",
  "Remote-first with co-working access",
  "Annual learning budget of ₹1,00,000",
  "Health insurance for you and your family",
  "Certification sponsorship",
  "Quarterly team retreats",
  "Latest hardware: MBP + peripherals of choice",
  "Flexible working hours",
]

export default function CareersPage() {
  return (
    <>
      <PageHeader
        badge="Careers"
        title="Build the Future of Enterprise IT"
        description="Join a team of engineers who design, deploy, and manage infrastructure for India's most ambitious companies."
        cta={{ text: "View Open Positions", href: "#openings" }}
      />

      <AnimatedSection className="py-20 border-y border-gray-800/60 bg-gray-900/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <StyledGrid>
            <ScrollReveal className="lg:col-span-2">
              <Badge className="mb-4">Why InspireIT?</Badge>
              <h2 className="text-3xl font-bold tracking-tight mb-4">Work With the Best in Enterprise Tech</h2>
              <p className="text-gray-500 leading-relaxed mb-6">
                We're a team of 80+ engineers, architects, and security professionals who take pride in solving hard infrastructure problems. Every project is a greenfield opportunity to work with the latest cloud, security, and automation technologies.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="text-center p-4 rounded-lg border border-gray-800 bg-card">
                  <p className="text-3xl font-bold text-blue-400">500+</p>
                  <p className="text-sm text-gray-500">Enterprise Clients</p>
                </div>
                <div className="text-center p-4 rounded-lg border border-gray-800 bg-card">
                  <p className="text-3xl font-bold text-blue-400">200+</p>
                  <p className="text-sm text-gray-500">Cloud Certifications</p>
                </div>
                <div className="text-center p-4 rounded-lg border border-gray-800 bg-card">
                  <p className="text-3xl font-bold text-blue-400">99.9%</p>
                  <p className="text-sm text-gray-500">SLA Achievement</p>
                </div>
                <div className="text-center p-4 rounded-lg border border-gray-800 bg-card">
                  <p className="text-3xl font-bold text-blue-400">80+</p>
                  <p className="text-sm text-gray-500">Team Members</p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="rounded-lg border border-gray-800 bg-card p-6">
                <h3 className="font-semibold mb-6">Perks & Benefits</h3>
                <div className="space-y-3">
                  {perks.map((perk) => (
                    <div key={perk} className="flex items-center gap-3 text-sm text-gray-400">
                      <div className="h-1.5 w-1.5 rounded-full bg-blue-400 shrink-0" />
                      {perk}
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </StyledGrid>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-20" id="openings">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal className="mb-12">
            <Badge className="mb-4">Open Positions</Badge>
            <h2 className="text-3xl font-bold tracking-tight mb-2">Join Our Team</h2>
            <p className="text-gray-500">We're looking for engineers who take pride in building reliable, secure, and scalable infrastructure.</p>
          </ScrollReveal>
          <StaggerContainer className="space-y-4">
            {careers.map((job) => (
              <ScrollReveal key={job.title}>
                <div className="rounded-lg border border-gray-800 bg-card p-5 hover:border-gray-600 transition-colors">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="font-semibold mb-1">{job.title}</h3>
                      <p className="text-sm text-gray-500 mb-2">{job.department} • {job.location}</p>
                      <p className="text-sm text-gray-500">{job.description}</p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <div className="hidden sm:flex flex-wrap gap-1.5">
                        <span className="text-xs text-gray-600 bg-gray-800/50 px-2 py-0.5 rounded flex items-center gap-1">
                          <MapPin className="h-3 w-3" /> {job.type}
                        </span>
                        <span className="text-xs text-gray-600 bg-gray-800/50 px-2 py-0.5 rounded flex items-center gap-1">
                          <Briefcase className="h-3 w-3" /> {job.experience}
                        </span>
                      </div>
                      <Button variant="outline" className="border-gray-700 text-sm group">
                        Apply
                        <ArrowRight className="ml-1.5 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </Button>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </StaggerContainer>
        </div>
      </AnimatedSection>

      <CTASection
        title="Don't See the Right Role?"
        description="We're always open to talking with talented engineers. Send us your CV."
        primaryCta={{ text: "Send Your CV", href: "/contact" }}
      />
    </>
  )
}

function StyledGrid({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`grid lg:grid-cols-3 gap-8 ${className}`}>{children}</div>
}
