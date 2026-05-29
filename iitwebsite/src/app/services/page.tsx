"use client"

import { Badge } from "@/components/ui/badge"
import PageHeader from "@/components/sections/PageHeader"
import CTASection from "@/components/sections/CTASection"
import FAQSection from "@/components/sections/FAQSection"
import AnimatedSection from "@/components/shared/AnimatedSection"
import StaggerContainer, { staggerItem } from "@/components/shared/StaggerContainer"
import ScrollReveal from "@/components/shared/ScrollReveal"
import ServiceCard from "@/components/cards/ServiceCard"
import { serviceCategories } from "@/data/services"
import { faqs } from "@/data/faq"

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        badge="Services"
        title="Enterprise Technology Services"
        description="From cloud architecture to managed security operations, we deliver the full spectrum of enterprise IT capabilities under one roof."
        cta={{ text: "Book a Consultation", href: "/consultation" }}
      />

      {serviceCategories.map((category, i) => (
        <AnimatedSection key={category.name} className={`py-16 ${i % 2 === 1 ? "border-y border-gray-800/60 bg-gray-900/20" : ""}`}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <ScrollReveal>
              <Badge className="mb-2">{category.name}</Badge>
              <p className="text-gray-500 mb-8 max-w-lg">{category.description}</p>
            </ScrollReveal>
            <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {category.services.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </StaggerContainer>
          </div>
        </AnimatedSection>
      ))}

      <FAQSection faqs={faqs} subtitle="Common questions about our services and engagement." />

      <CTASection
        title="Not Sure Which Service You Need?"
        description="Our architects will help you identify the right solutions for your infrastructure, security, and business goals."
        primaryCta={{ text: "Get Free Consultation", href: "/consultation" }}
        secondaryCta={{ text: "Call Us: +91 96208 90999", href: "tel:+919620890999" }}
      />
    </>
  )
}
