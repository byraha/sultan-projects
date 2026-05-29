"use client"

import { Bot, Brain, Zap, Sparkles, BarChart3 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import PageHeader from "@/components/sections/PageHeader"
import CTASection from "@/components/sections/CTASection"
import AnimatedSection from "@/components/shared/AnimatedSection"
import StaggerContainer from "@/components/shared/StaggerContainer"
import ScrollReveal from "@/components/shared/ScrollReveal"
import ServiceCard from "@/components/cards/ServiceCard"
import services from "@/data/services"

const aiServices = services.filter(s => ["ai-integration", "automation"].includes(s.id))

const useCases = [
  {
    icon: Bot,
    title: "Intelligent Document Processing",
    desc: "Extract, classify, and process documents using Azure Document Intelligence and OpenAI.",
    impact: "80% reduction in manual processing time",
  },
  {
    icon: Brain,
    title: "LLM-Powered Applications",
    desc: "Deploy private, secure LLM instances for customer support, code generation, and knowledge retrieval.",
    impact: "200+ hours saved monthly",
  },
  {
    icon: Zap,
    title: "Process Automation",
    desc: "Automate complex workflows across systems using Power Automate, RPA, and custom scripts.",
    impact: "90% faster process execution",
  },
  {
    icon: BarChart3,
    title: "Predictive Analytics",
    desc: "ML-powered forecasting for demand, inventory, and operational metrics.",
    impact: "95% forecast accuracy",
  },
]

export default function AIAutomationPage() {
  return (
    <>
      <PageHeader
        badge="AI & Automation"
        title="AI Integration & Intelligent Automation"
        description="Deploy AI at enterprise scale. From Azure OpenAI integration to custom ML pipelines, we build automation that delivers measurable ROI."
        cta={{ text: "Explore AI Solutions", href: "/consultation" }}
      />

      <AnimatedSection className="py-20 border-y border-gray-800/60 bg-gray-900/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal className="mb-12">
            <Badge className="mb-4">Use Cases</Badge>
            <h2 className="text-3xl font-bold tracking-tight">AI That Delivers Real Impact</h2>
          </ScrollReveal>
          <StaggerContainer className="grid md:grid-cols-2 gap-4 max-w-4xl">
            {useCases.map((uc) => (
              <ScrollReveal key={uc.title}>
                <div className="rounded-lg border border-gray-800 bg-card p-5 hover:border-gray-600 transition-colors">
                  <div className="flex gap-3">
                    <div className="h-10 w-10 rounded-lg bg-blue-500/10 flex items-center justify-center shrink-0">
                      <uc.icon className="h-5 w-5 text-blue-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm mb-1">{uc.title}</h3>
                      <p className="text-sm text-gray-500 mb-2">{uc.desc}</p>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-green-400">
                        <Sparkles className="h-3 w-3" />
                        {uc.impact}
                      </span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </StaggerContainer>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal className="mb-12">
            <Badge className="mb-4">Technology Stack</Badge>
            <h2 className="text-3xl font-bold tracking-tight">Built on Azure AI</h2>
          </ScrollReveal>
          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {aiServices.map((s) => <ServiceCard key={s.id} service={s} />)}
          </StaggerContainer>
        </div>
      </AnimatedSection>

      <CTASection
        title="Ready to Automate Your Operations?"
        description="Discover what AI can do for your business with a free automation opportunity assessment."
        primaryCta={{ text: "Get AI Assessment", href: "/consultation" }}
      />
    </>
  )
}
