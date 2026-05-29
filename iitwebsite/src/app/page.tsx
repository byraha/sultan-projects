"use client"

import { ArrowRight, ChevronRight, BarChart3, Shield, Cloud, Cpu, Network, Database, Bot } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

const platforms = [
  {
    icon: Cloud,
    title: "Cloud Infrastructure",
    description: "Enterprise-grade Azure and AWS architecture, migration, and optimization at scale.",
    href: "/cloud-solutions",
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description: "24/7 SOC operations, MDR, SIEM, and zero-trust security for modern enterprises.",
    href: "/cybersecurity",
  },
  {
    icon: Cpu,
    title: "AI & Automation",
    description: "Custom AI solutions, LLM deployment, and intelligent process automation.",
    href: "/ai-automation",
  },
  {
    icon: BarChart3,
    title: "Managed IT Services",
    description: "Comprehensive IT management with 24/7 monitoring and proactive maintenance.",
    href: "/managed-it-services",
  },
  {
    icon: Network,
    title: "DevOps & Infrastructure",
    description: "CI/CD, Kubernetes, IaC, and full-stack observability for engineering teams.",
    href: "/devops-infrastructure",
  },
  {
    icon: Database,
    title: "Data & Analytics",
    description: "Data engineering, analytics platforms, and business intelligence solutions.",
    href: "/services",
  },
]

const caseStudies = [
  {
    title: "Enterprise Azure Migration & Modernization",
    client: "TechVista Enterprises",
    metric: "42% cost reduction",
    description: "Phased migration of 45+ workloads to Azure with zero downtime.",
    tags: ["Azure", "AKS", "Migration"],
  },
  {
    title: "SOC 2.0 Deployment for FinScale",
    client: "FinScale Solutions",
    metric: "100% compliance pass rate",
    description: "Full SOC 2.0 with SIEM, EDR, and 24/7 monitoring across 1,500 endpoints.",
    tags: ["SOC", "Azure Sentinel", "CrowdStrike"],
  },
  {
    title: "Multi-Site VPN for Retail Chain",
    client: "RetailMax Group",
    metric: "60% latency reduction",
    description: "Hub-and-spoke VPN topology connecting 45 stores with SD-WAN optimization.",
    tags: ["Networking", "Azure VPN", "SD-WAN"],
  },
  {
    title: "AI-Powered Automation for Healthcare",
    client: "MediServe Healthcare",
    metric: "4,000 hrs/month saved",
    description: "AI pipeline using Azure OpenAI for patient data processing and compliance.",
    tags: ["AI", "Azure OpenAI", "Automation"],
  },
  {
    title: "Managed IT Transformation for EduPrime",
    client: "EduPrime Institutions",
    metric: "35% IT cost reduction",
    description: "Centralized IT management across 12 campuses with unified security.",
    tags: ["Managed IT", "M365", "Intune"],
  },
  {
    title: "Cloud Cost Optimization Program",
    client: "CloudFirst Labs",
    metric: "40% cloud spend reduction",
    description: "FinOps implementation with right-sizing, reserved instances, and governance.",
    tags: ["FinOps", "Azure", "Cost Optimization"],
  },
]

const insights = [
  {
    title: "Azure Cost Optimization: 10 Strategies That Saved Our Clients 40%",
    category: "Cloud",
    date: "Dec 15, 2025",
    href: "/blog/azure-cost-optimization-2025",
  },
  {
    title: "SOC vs MDR: Which Security Model Is Right for Your Business?",
    category: "Security",
    date: "Nov 28, 2025",
    href: "/blog/soc-vs-mdr-which-one",
  },
  {
    title: "Kubernetes in Production: Architecture Patterns That Scale",
    category: "DevOps",
    date: "Nov 10, 2025",
    href: "/blog/kubernetes-production-best-practices",
  },
]

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-24 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/5 px-4 py-1.5 text-sm text-blue-400 mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500" />
              </span>
              Enterprise Technology Partner — India
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-6 text-balance">
              Intelligence alone doesn&apos;t create impact.
              <br />
              <span className="text-blue-400">Its application does.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mb-10 leading-relaxed">
              From cloud migration to AI automation to 24/7 security operations — 
              we design, deploy, and manage the enterprise infrastructure that powers 
              India&apos;s most ambitious companies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="default" size="xl" className="bg-blue-600 hover:bg-blue-500 text-base px-8" asChild>
                <a href="/consultation">
                  Book a Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button variant="outline" size="xl" className="text-base border-gray-700 hover:border-gray-500" asChild>
                <a href="/services">
                  Explore Services
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-gray-800/60">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "500+", label: "Enterprise Clients" },
              { value: "99.9%", label: "Uptime SLA" },
              { value: "200+", label: "Cloud Certifications" },
              { value: "15 min", label: "Incident Response" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl font-bold text-blue-400 mb-1">{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platforms / Services */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-sm font-semibold text-blue-400 uppercase tracking-wider mb-4">
                What We Do
              </h2>
              <p className="text-3xl md:text-4xl font-bold tracking-tight leading-tight mb-6">
                Built on deep technical expertise.
                <br />
                <span className="text-gray-400">Designed for enterprise impact.</span>
              </p>
              <p className="text-gray-500 leading-relaxed mb-8 max-w-md">
                Every solution is designed and delivered by certified architects. 
                From cloud strategy to SOC operations, we bring enterprise-grade 
                capability to every engagement.
              </p>
              <Button variant="default" className="bg-blue-600 hover:bg-blue-500" asChild>
                <Link href="/services">
                  View All Services
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {platforms.map((platform) => {
                const Icon = platform.icon
                return (
                  <Link
                    key={platform.title}
                    href={platform.href}
                    className="group rounded-lg border border-gray-800 bg-card p-5 hover:border-gray-600 transition-colors"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <Icon className="h-5 w-5 text-blue-400" />
                      <h3 className="font-semibold text-sm">{platform.title}</h3>
                    </div>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      {platform.description}
                    </p>
                  </Link>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Client Impact */}
      <section className="py-24 md:py-32 bg-gray-900/30 border-y border-gray-800/60">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-sm font-semibold text-blue-400 uppercase tracking-wider mb-4">
                Client Impact
              </h2>
              <p className="text-3xl md:text-4xl font-bold tracking-tight">
                Building things that will last.
              </p>
            </div>
            <Link
              href="/case-studies"
              className="hidden md:flex items-center gap-1 text-sm text-gray-400 hover:text-white transition-colors"
            >
              View all case studies
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {caseStudies.slice(0, 6).map((study) => (
              <Link
                key={study.title}
                href="/case-studies"
                className="group rounded-lg border border-gray-800 bg-card p-6 hover:border-gray-600 transition-colors"
              >
                <div className="flex items-start justify-between mb-2">
                  <p className="text-2xl font-bold text-blue-400">{study.metric}</p>
                </div>
                <h3 className="font-semibold mb-1 group-hover:text-blue-400 transition-colors">{study.title}</h3>
                <p className="text-xs text-gray-500 mb-2">{study.client}</p>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">{study.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {study.tags.map((tag) => (
                    <span key={tag} className="text-xs text-gray-600 bg-gray-800/50 px-2 py-0.5 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center md:hidden">
            <Button variant="outline" className="border-gray-700" asChild>
              <Link href="/case-studies">
                View all case studies
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Insights / Blog */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-sm font-semibold text-blue-400 uppercase tracking-wider mb-4">
                Insights
              </h2>
              <p className="text-3xl md:text-4xl font-bold tracking-tight">
                Thinking ahead.
              </p>
            </div>
            <Link
              href="/blog"
              className="hidden md:flex items-center gap-1 text-sm text-gray-400 hover:text-white transition-colors"
            >
              View all insights
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {insights.map((post) => (
              <Link
                key={post.title}
                href={post.href}
                className="group rounded-lg border border-gray-800 bg-card p-6 hover:border-gray-600 transition-colors"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="outline" className="text-xs border-gray-700 text-gray-400">
                    {post.category}
                  </Badge>
                  <span className="text-xs text-gray-600">{post.date}</span>
                </div>
                <h3 className="font-semibold group-hover:text-blue-400 transition-colors leading-snug">
                  {post.title}
                </h3>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center md:hidden">
            <Button variant="outline" className="border-gray-700" asChild>
              <Link href="/blog">
                View all insights
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 border-t border-gray-800/60">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Let&apos;s build the future of your infrastructure.
            </h2>
            <p className="text-gray-500 mb-8 leading-relaxed">
              Book a free 30-minute consultation with our architects. We&apos;ll review your 
              current setup and provide actionable recommendations — no obligation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="default" className="bg-blue-600 hover:bg-blue-500 text-base px-8" asChild>
                <a href="/consultation">
                  Book Free Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button variant="outline" className="text-base border-gray-700" asChild>
                <a href="tel:+919620890999">
                  Call +91 96208 90999
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
