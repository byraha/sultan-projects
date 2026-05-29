"use client"

import { Badge } from "@/components/ui/badge"
import PageHeader from "@/components/sections/PageHeader"
import CTASection from "@/components/sections/CTASection"
import AnimatedSection from "@/components/shared/AnimatedSection"
import StaggerContainer from "@/components/shared/StaggerContainer"
import ScrollReveal from "@/components/shared/ScrollReveal"
import TeamCard from "@/components/cards/TeamCard"
import { team } from "@/data/team"

const values = [
  { title: "Technical Excellence", desc: "Every solution is designed by certified architects and built by engineers who've delivered at global scale." },
  { title: "Client Partnership", desc: "We don't just deliver projects — we build long-term partnerships with measurable outcomes." },
  { title: "Certified Expertise", desc: "200+ cloud certifications across Azure, AWS, Kubernetes, and security domains." },
  { title: "Continuous Innovation", desc: "We invest in emerging technologies so our clients always stay ahead." },
]

const timeline = [
  { year: "2018", event: "InspireIT founded in Bengaluru with a vision to deliver enterprise-grade cloud solutions." },
  { year: "2019", event: "Became Microsoft Gold Partner. Delivered first 10 enterprise Azure migrations." },
  { year: "2020", event: "Launched SOC 2.0 practice. Built 24/7 Security Operations Center." },
  { year: "2021", event: "Expanded into DevOps and AI/automation. 50+ enterprise clients." },
  { year: "2022", event: "AWS Advanced Partner. Launched managed services division with 24/7 NOC." },
  { year: "2023", event: "200+ enterprise clients. Launched AI practice with Azure OpenAI." },
  { year: "2024", event: "500+ enterprise clients. 99.9% SLA achievement across all managed services." },
  { year: "2025", event: "Expanded training division. Launch of InspireIT Labs." },
]

export default function AboutPage() {
  return (
    <>
      <PageHeader
        badge="About Us"
        title="India's Trusted Enterprise Technology Partner"
        description="We are architects, engineers, and security professionals who build and manage the infrastructure that powers India's most ambitious companies."
      />

      <AnimatedSection className="py-20 border-y border-gray-800/60 bg-gray-900/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <Badge className="mb-4">Our Story</Badge>
              <h2 className="text-3xl font-bold tracking-tight mb-4">Built by Engineers, for Enterprises</h2>
              <p className="text-gray-500 leading-relaxed mb-4">
                InspireIT was founded in 2018 by a team of former Microsoft architects and enterprise IT leaders who saw a gap in the Indian market: enterprises needed a technology partner with global expertise but local understanding.
              </p>
              <p className="text-gray-500 leading-relaxed mb-4">
                Today, we serve 500+ enterprise clients across healthcare, education, retail, financial services, and manufacturing — delivering cloud, security, AI, and managed IT solutions that drive measurable outcomes.
              </p>
              <p className="text-gray-500 leading-relaxed">
                Our team holds 200+ cloud certifications, and our SOC operates 24/7/365. We&apos;re not consultants — we&apos;re builders who deploy, manage, and optimize the technology that runs your business.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="rounded-lg border border-gray-800 bg-card p-6">
                <h3 className="text-lg font-semibold mb-6">Our Journey</h3>
                <div className="space-y-4">
                  {timeline.map((t) => (
                    <div key={t.year} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="h-2.5 w-2.5 rounded-full bg-blue-400 shrink-0" />
                        <div className="w-px flex-1 bg-gray-800" />
                      </div>
                      <div>
                        <span className="text-sm font-bold text-blue-400">{t.year}</span>
                        <p className="text-sm text-gray-500">{t.event}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal className="mb-12">
            <Badge className="mb-4">Our Values</Badge>
            <h2 className="text-3xl font-bold tracking-tight">What Drives Us</h2>
          </ScrollReveal>
          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <ScrollReveal key={v.title}>
                <div>
                  <h3 className="font-semibold mb-2">{v.title}</h3>
                  <p className="text-sm text-gray-500">{v.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </StaggerContainer>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-20 border-y border-gray-800/60 bg-gray-900/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal className="mb-12">
            <Badge className="mb-4">Leadership</Badge>
            <h2 className="text-3xl font-bold tracking-tight">Meet the Team</h2>
          </ScrollReveal>
          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {team.map((member) => <TeamCard key={member.name} member={member} />)}
          </StaggerContainer>
        </div>
      </AnimatedSection>

      <CTASection
        title="Want to Work With Us?"
        description="We're always looking for talented engineers and security professionals."
        primaryCta={{ text: "View Open Positions", href: "/careers" }}
        secondaryCta={{ text: "Contact Us", href: "/contact" }}
      />
    </>
  )
}
