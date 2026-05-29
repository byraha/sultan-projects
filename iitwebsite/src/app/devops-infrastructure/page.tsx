"use client"

import { Badge } from "@/components/ui/badge"
import PageHeader from "@/components/sections/PageHeader"
import CTASection from "@/components/sections/CTASection"
import AnimatedSection from "@/components/shared/AnimatedSection"
import StaggerContainer from "@/components/shared/StaggerContainer"
import ScrollReveal from "@/components/shared/ScrollReveal"
import ServiceCard from "@/components/cards/ServiceCard"
import services from "@/data/services"

const devopsServices = services.filter(s =>
  ["devops", "kubernetes", "docker", "infrastructure-modernization", "monitoring-observability", "server-infrastructure", "virtualization"].includes(s.id)
)

const pipelineSteps = ["Code", "Build", "Test", "Deploy", "Monitor"]

export default function DevOpsInfrastructurePage() {
  return (
    <>
      <PageHeader
        badge="DevOps & Infrastructure"
        title="Modern DevOps & Infrastructure Engineering"
        description="CI/CD pipelines, Kubernetes orchestration, Infrastructure as Code, and full-stack observability for engineering teams that ship fast."
        cta={{ text: "Talk to a DevOps Architect", href: "/consultation" }}
      />

      <AnimatedSection className="py-20 border-y border-gray-800/60 bg-gray-900/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal className="mb-12">
            <Badge className="mb-4">CI/CD Pipeline</Badge>
            <h2 className="text-3xl font-bold tracking-tight">From Commit to Production</h2>
          </ScrollReveal>
          <div className="flex flex-col md:flex-row items-center justify-center gap-0 md:gap-2">
            {pipelineSteps.map((p, i) => (
              <ScrollReveal key={p} delay={i * 0.1}>
                <div className="flex items-center">
                  <div className="flex flex-col items-center p-4 min-w-[100px]">
                    <div className="h-10 w-10 rounded-full bg-blue-500/10 flex items-center justify-center mb-2 border border-blue-500/30">
                      <span className="text-sm font-bold text-blue-400">{i + 1}</span>
                    </div>
                    <span className="text-sm font-semibold">{p}</span>
                  </div>
                  {i < pipelineSteps.length - 1 && (
                    <div className="hidden md:block w-6 h-px bg-gray-700" />
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal className="mb-12">
            <Badge className="mb-4">Infrastructure Services</Badge>
            <h2 className="text-3xl font-bold tracking-tight">Everything Infrastructure</h2>
          </ScrollReveal>
          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {devopsServices.map((s) => <ServiceCard key={s.id} service={s} />)}
          </StaggerContainer>
        </div>
      </AnimatedSection>

      <CTASection
        title="Modernize Your Infrastructure"
        description="Move from manual operations to automated, cloud-native infrastructure."
        primaryCta={{ text: "Start Your DevOps Journey", href: "/consultation" }}
      />
    </>
  )
}
