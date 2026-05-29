"use client"

import { HeadphonesIcon, Clock, Shield, TrendingUp } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import PageHeader from "@/components/sections/PageHeader"
import CTASection from "@/components/sections/CTASection"
import AnimatedSection from "@/components/shared/AnimatedSection"
import StaggerContainer from "@/components/shared/StaggerContainer"
import ScrollReveal from "@/components/shared/ScrollReveal"
import GradientText from "@/components/shared/GradientText"

const serviceTiers = [
  {
    name: "Essential",
    features: ["Monitoring & Alerts", "Helpdesk (Business Hours)", "Monthly Patch Management", "Basic Security", "Monthly Reports"],
    popular: false,
  },
  {
    name: "Professional",
    features: ["24/7 Monitoring", "24/7 Helpdesk", "Patch Management", "EDR Protection", "Backup Management", "Weekly Reports", "Quarterly Reviews"],
    popular: true,
  },
  {
    name: "Enterprise",
    features: ["Everything in Professional", "Dedicated Account Manager", "24/7 SOC Coverage", "SIEM Integration", "Compliance Management", "On-site Support", "Architecture Advisory"],
    popular: false,
  },
]

export default function ManagedITPage() {
  return (
    <>
      <PageHeader
        badge="Managed IT Services"
        title="Enterprise Managed IT Infrastructure"
        description="Comprehensive IT management with 24/7 monitoring, proactive maintenance, and guaranteed response times."
        cta={{ text: "Get Managed IT Quote", href: "/consultation" }}
      />

      <AnimatedSection className="py-20 border-y border-gray-800/60 bg-gray-900/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: HeadphonesIcon, value: "< 15 min", label: "Critical Response Time" },
              { icon: Clock, value: "99.9%", label: "Uptime SLA" },
              { icon: Shield, value: "24/7/365", label: "Coverage" },
              { icon: TrendingUp, value: "35%", label: "Avg. Cost Reduction" },
            ].map((stat) => (
              <ScrollReveal key={stat.label}>
                <div className="text-center">
                  <stat.icon className="h-6 w-6 text-blue-400 mx-auto mb-2" />
                  <p className="text-xl font-bold text-blue-400">{stat.value}</p>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </StaggerContainer>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal className="mb-12">
            <Badge className="mb-4">Service Tiers</Badge>
            <h2 className="text-3xl font-bold tracking-tight">Choose Your Service Level</h2>
          </ScrollReveal>
          <StaggerContainer className="grid md:grid-cols-3 gap-4 max-w-5xl">
            {serviceTiers.map((tier) => (
              <ScrollReveal key={tier.name}>
                <div className={`rounded-lg border p-6 h-full ${tier.popular ? "border-blue-500/30 bg-blue-500/5 relative" : "border-gray-800 bg-card"}`}>
                  {tier.popular && (
                    <Badge className="absolute -top-2.5 left-4">Most Popular</Badge>
                  )}
                  <h3 className="text-lg font-bold mb-4">{tier.name}</h3>
                  <ul className="space-y-2">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-gray-400">
                        <div className="h-1 w-1 rounded-full bg-blue-400 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </StaggerContainer>
        </div>
      </AnimatedSection>

      <CTASection
        title="Let Us Handle Your IT Operations"
        description="Free up your team and reduce costs with our comprehensive managed services."
        primaryCta={{ text: "Schedule a Consultation", href: "/consultation" }}
        secondaryCta={{ text: "Call Us: +91 96208 90999", href: "tel:+919620890999" }}
      />
    </>
  )
}
