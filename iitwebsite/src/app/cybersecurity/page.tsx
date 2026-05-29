"use client"

import { Eye, Search, Siren, Lock } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import PageHeader from "@/components/sections/PageHeader"
import CTASection from "@/components/sections/CTASection"
import AnimatedSection from "@/components/shared/AnimatedSection"
import StaggerContainer from "@/components/shared/StaggerContainer"
import ScrollReveal from "@/components/shared/ScrollReveal"
import ServiceCard from "@/components/cards/ServiceCard"
import services from "@/data/services"

const securityServices = services.filter(s =>
  ["firewall-security", "soc-monitoring", "mdr", "siem", "endpoint-security", "identity-management", "compliance-solutions", "vpn-infrastructure"].includes(s.id)
)

const features = [
  { icon: Eye, title: "24/7 Threat Monitoring", desc: "Real-time monitoring across all infrastructure layers and endpoints." },
  { icon: Search, title: "SIEM & Log Correlation", desc: "Azure Sentinel, Splunk, and ELK deployments with custom correlation rules." },
  { icon: Siren, title: "Incident Response", desc: "Structured IR with containment, eradication, and recovery procedures." },
  { icon: Lock, title: "Zero Trust Architecture", desc: "Identity-first security with Conditional Access, PIM, and micro-segmentation." },
]

export default function CybersecurityPage() {
  return (
    <>
      <PageHeader
        badge="Cybersecurity"
        title="Enterprise Cybersecurity Operations"
        description="24/7 SOC monitoring, MDR, SIEM deployment, and compliance solutions. We protect what powers your business."
        cta={{ text: "Schedule Security Assessment", href: "/consultation" }}
      />

      <AnimatedSection className="py-20 border-y border-gray-800/60 bg-gray-900/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <StaggerContainer className="grid md:grid-cols-4 gap-6">
            {features.map((f) => (
              <ScrollReveal key={f.title}>
                <div>
                  <div className="h-10 w-10 rounded-lg bg-red-500/10 flex items-center justify-center mb-3">
                    <f.icon className="h-5 w-5 text-red-400" />
                  </div>
                  <h3 className="font-semibold text-sm mb-1">{f.title}</h3>
                  <p className="text-sm text-gray-500">{f.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </StaggerContainer>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal className="mb-12">
            <Badge className="mb-4">Security Services</Badge>
            <h2 className="text-3xl font-bold tracking-tight">Defense in Depth</h2>
            <p className="text-gray-500 max-w-xl mt-2">Multi-layered security covering network, endpoint, identity, application, and data.</p>
          </ScrollReveal>
          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {securityServices.map((s) => (
              <ServiceCard key={s.id} service={s} />
            ))}
          </StaggerContainer>
        </div>
      </AnimatedSection>

      <CTASection
        title="Not Sure If You're Secure?"
        description="Get a free security gap assessment and see where your infrastructure stands."
        primaryCta={{ text: "Get Free Security Assessment", href: "/consultation" }}
      />
    </>
  )
}
