"use client"

import { Upload, Network, TrendingDown, BarChart3 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import PageHeader from "@/components/sections/PageHeader"
import CTASection from "@/components/sections/CTASection"
import AnimatedSection from "@/components/shared/AnimatedSection"
import StaggerContainer from "@/components/shared/StaggerContainer"
import ScrollReveal from "@/components/shared/ScrollReveal"
import ServiceCard from "@/components/cards/ServiceCard"
import services from "@/data/services"

const cloudServices = services.filter(s =>
  ["azure-solutions", "aws-solutions", "hybrid-cloud", "cloud-migration", "cloud-cost-optimization"].includes(s.id)
)

const features = [
  { icon: Upload, title: "Lift & Shift Migration", desc: "Rapid migration with zero downtime using Azure Migrate and AWS MGN." },
  { icon: Network, title: "Hybrid Connectivity", desc: "Azure ExpressRoute, AWS Direct Connect, and VPN solutions for seamless hybrid clouds." },
  { icon: TrendingDown, title: "Cost Optimization", desc: "FinOps-driven cloud cost management, right-sizing, and reserved instance planning." },
  { icon: BarChart3, title: "Cloud Governance", desc: "Policy-driven management with Azure Policy, AWS Organizations, and compliance automation." },
]

export default function CloudSolutionsPage() {
  return (
    <>
      <PageHeader
        badge="Cloud Solutions"
        title="Azure, AWS & Hybrid Cloud Solutions"
        description="Enterprise-grade cloud architecture, migration, and optimization services. Certified across Azure and AWS with 200+ successful migrations."
        cta={{ text: "Schedule Cloud Assessment", href: "/consultation" }}
      />

      <AnimatedSection className="py-20 border-y border-gray-800/60 bg-gray-900/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <StaggerContainer className="grid md:grid-cols-4 gap-6">
            {features.map((f) => (
              <ScrollReveal key={f.title}>
                <div>
                  <div className="h-10 w-10 rounded-lg bg-blue-500/10 flex items-center justify-center mb-3">
                    <f.icon className="h-5 w-5 text-blue-400" />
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
            <Badge className="mb-4">Cloud Services</Badge>
            <h2 className="text-3xl font-bold tracking-tight">Everything Your Cloud Needs</h2>
          </ScrollReveal>
          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {cloudServices.map((s) => (
              <ServiceCard key={s.id} service={s} />
            ))}
          </StaggerContainer>
        </div>
      </AnimatedSection>

      <CTASection
        title="Ready to Move to the Cloud?"
        description="Get a free cloud readiness assessment and cost optimization analysis from our certified architects."
        primaryCta={{ text: "Get Free Cloud Assessment", href: "/consultation" }}
        secondaryCta={{ text: "Explore Pricing", href: "/services" }}
      />
    </>
  )
}
