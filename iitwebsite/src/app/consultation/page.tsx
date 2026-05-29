"use client"

import { useState, createContext, useContext } from "react"
import { ArrowRight, ArrowLeft, CheckCircle, Building2, Users, Shield, Server, Bot, GraduationCap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import PageHeader from "@/components/sections/PageHeader"
import CTASection from "@/components/sections/CTASection"
import ScrollReveal from "@/components/shared/ScrollReveal"

type FormData = {
  name: string
  email: string
  phone: string
  company: string
  designation: string
  serviceInterest: string
  budget: string
  timeline: string
  teamSize: string
  challenges: string
  referral: string
}

const initialFormData: FormData = {
  name: "",
  email: "",
  phone: "",
  company: "",
  designation: "",
  serviceInterest: "",
  budget: "",
  timeline: "",
  teamSize: "",
  challenges: "",
  referral: "",
}

const stepLabels = ["About You", "Company", "Project", "Review"]

const steps = [
  { title: "About You", subtitle: "Let's get to know you" },
  { title: "Your Company", subtitle: "Tell us about your organization" },
  { title: "Your Project", subtitle: "Describe what you need" },
  { title: "Review", subtitle: "Confirm and submit" },
]

export default function ConsultationPage() {
  const [step, setStep] = useState(0)
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [submitted, setSubmitted] = useState(false)

  const update = (field: keyof FormData, value: string) =>
    setFormData((prev) => ({ ...prev, [field]: value }))

  const canProceed = () => {
    if (step === 0) return formData.name && formData.email && formData.phone
    if (step === 1) return formData.company
    if (step === 2) return formData.serviceInterest && formData.challenges
    return true
  }

  const progress = ((step + 1) / steps.length) * 100

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="max-w-lg mx-auto px-6 text-center">
          <div className="h-16 w-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-8 w-8 text-green-400" />
          </div>
          <h1 className="text-3xl font-bold mb-3">Thank You!</h1>
          <p className="text-gray-500 mb-2">
            Your consultation request has been received. Our team will review your requirements and reach out within 24 hours.
          </p>
          <p className="text-sm text-gray-600 mb-8">
            You'll receive a confirmation email at <span className="text-blue-400">{formData.email}</span>.
          </p>
          <div className="h-px bg-gray-800 mb-8" />
          <div className="text-left bg-card border border-gray-800 rounded-lg p-5 mb-8 text-sm space-y-2">
            <p><span className="text-gray-500">Name:</span> {formData.name}</p>
            <p><span className="text-gray-500">Company:</span> {formData.company}</p>
            <p><span className="text-gray-500">Service Interest:</span> {formData.serviceInterest}</p>
            <p><span className="text-gray-500">Timeline:</span> {formData.timeline}</p>
          </div>
          <Button variant="outline" className="border-gray-700" asChild>
            <a href="/">Return Home</a>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <>
      <PageHeader
        badge="Consultation"
        title="Book a Free Architecture Consultation"
        description="Tell us about your infrastructure needs and we'll design a solution tailored to your goals."
      />

      <section className="py-20">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <div className="rounded-lg border border-gray-800 bg-card p-6 sm:p-8">
              {/* Progress bar */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-gray-500">Step {step + 1} of {steps.length}</span>
                  <span className="text-xs text-gray-500">{Math.round(progress)}%</span>
                </div>
                <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
                </div>
              </div>

              {/* Step indicators */}
              <div className="flex items-center justify-between mb-8">
                {steps.map((s, i) => (
                  <div key={i} className="flex flex-col items-center">
                    <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-semibold transition-colors ${
                      i <= step ? "bg-blue-500 text-white" : "bg-gray-800 text-gray-600"
                    }`}>
                      {i + 1}
                    </div>
                    <span className={`text-xs mt-1 hidden sm:block ${i <= step ? "text-blue-400" : "text-gray-600"}`}>{s.title}</span>
                  </div>
                ))}
              </div>

              <form onSubmit={(e) => { e.preventDefault(); if (step === steps.length - 1) { setSubmitted(true) } else { setStep((s) => Math.min(s + 1, steps.length - 1)) } }}>
                {step === 0 && (
                  <div className="space-y-4">
                    <h2 className="text-xl font-bold">{steps[0].title}</h2>
                    <p className="text-sm text-gray-500 mb-4">{steps[0].subtitle}</p>
                    <div className="space-y-1.5">
                      <label className="text-sm text-gray-400">Full Name *</label>
                      <input
                        required
                        value={formData.name}
                        onChange={(e) => update("name", e.target.value)}
                        className="flex h-10 w-full rounded-md border border-gray-700 bg-transparent px-3 py-2 text-sm text-white placeholder:text-gray-600 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-500"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm text-gray-400">Email Address *</label>
                      <input
                        required
                        type="email"
                        value={formData.email}
                        onChange={(e) => update("email", e.target.value)}
                        className="flex h-10 w-full rounded-md border border-gray-700 bg-transparent px-3 py-2 text-sm text-white placeholder:text-gray-600 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-500"
                        placeholder="john@company.com"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm text-gray-400">Phone Number *</label>
                      <input
                        required
                        value={formData.phone}
                        onChange={(e) => update("phone", e.target.value)}
                        className="flex h-10 w-full rounded-md border border-gray-700 bg-transparent px-3 py-2 text-sm text-white placeholder:text-gray-600 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-500"
                        placeholder="+91 9XXXXXXXXX"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm text-gray-400">Designation</label>
                      <input
                        value={formData.designation}
                        onChange={(e) => update("designation", e.target.value)}
                        className="flex h-10 w-full rounded-md border border-gray-700 bg-transparent px-3 py-2 text-sm text-white placeholder:text-gray-600 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-500"
                        placeholder="CTO / VP Engineering / IT Director"
                      />
                    </div>
                  </div>
                )}

                {step === 1 && (
                  <div className="space-y-4">
                    <h2 className="text-xl font-bold">{steps[1].title}</h2>
                    <p className="text-sm text-gray-500 mb-4">{steps[1].subtitle}</p>
                    <div className="space-y-1.5">
                      <label className="text-sm text-gray-400">Company Name *</label>
                      <input
                        required
                        value={formData.company}
                        onChange={(e) => update("company", e.target.value)}
                        className="flex h-10 w-full rounded-md border border-gray-700 bg-transparent px-3 py-2 text-sm text-white placeholder:text-gray-600 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-500"
                        placeholder="Acme Corp"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm text-gray-400">Team Size</label>
                      <select
                        value={formData.teamSize}
                        onChange={(e) => update("teamSize", e.target.value)}
                        className="flex h-10 w-full rounded-md border border-gray-700 bg-transparent px-3 py-2 text-sm text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-500"
                      >
                        <option className="bg-[#0a0a0a]" value="">Select team size</option>
                        <option className="bg-[#0a0a0a]" value="1-10">1-10 employees</option>
                        <option className="bg-[#0a0a0a]" value="11-50">11-50 employees</option>
                        <option className="bg-[#0a0a0a]" value="51-200">51-200 employees</option>
                        <option className="bg-[#0a0a0a]" value="201-1000">201-1,000 employees</option>
                        <option className="bg-[#0a0a0a]" value="1000+">1,000+ employees</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm text-gray-400">How did you hear about us?</label>
                      <input
                        value={formData.referral}
                        onChange={(e) => update("referral", e.target.value)}
                        className="flex h-10 w-full rounded-md border border-gray-700 bg-transparent px-3 py-2 text-sm text-white placeholder:text-gray-600 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-500"
                        placeholder="Google, LinkedIn, Referral, etc."
                      />
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-4">
                    <h2 className="text-xl font-bold">{steps[2].title}</h2>
                    <p className="text-sm text-gray-500 mb-4">{steps[2].subtitle}</p>
                    <div className="space-y-1.5">
                      <label className="text-sm text-gray-400">Service You're Interested In *</label>
                      <select
                        required
                        value={formData.serviceInterest}
                        onChange={(e) => update("serviceInterest", e.target.value)}
                        className="flex h-10 w-full rounded-md border border-gray-700 bg-transparent px-3 py-2 text-sm text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-500"
                      >
                        <option className="bg-[#0a0a0a]" value="">Select a service</option>
                        <option className="bg-[#0a0a0a]" value="Cloud Solutions">Cloud Solutions</option>
                        <option className="bg-[#0a0a0a]" value="Cybersecurity">Cybersecurity</option>
                        <option className="bg-[#0a0a0a]" value="Managed IT Services">Managed IT Services</option>
                        <option className="bg-[#0a0a0a]" value="AI & Automation">AI & Automation</option>
                        <option className="bg-[#0a0a0a]" value="DevOps & Infrastructure">DevOps & Infrastructure</option>
                        <option className="bg-[#0a0a0a]" value="Training">Training</option>
                        <option className="bg-[#0a0a0a]" value="Multiple">Multiple / Not Sure</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm text-gray-400">Budget Range</label>
                      <select
                        value={formData.budget}
                        onChange={(e) => update("budget", e.target.value)}
                        className="flex h-10 w-full rounded-md border border-gray-700 bg-transparent px-3 py-2 text-sm text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-500"
                      >
                        <option className="bg-[#0a0a0a]" value="">Select budget</option>
                        <option className="bg-[#0a0a0a]" value="< 5 Lakhs">&lt; ₹5 Lakhs</option>
                        <option className="bg-[#0a0a0a]" value="5-15 Lakhs">₹5 - ₹15 Lakhs</option>
                        <option className="bg-[#0a0a0a]" value="15-50 Lakhs">₹15 - ₹50 Lakhs</option>
                        <option className="bg-[#0a0a0a]" value="50 Lakhs - 1 Cr">₹50 Lakhs - ₹1 Cr</option>
                        <option className="bg-[#0a0a0a]" value="> 1 Cr">&gt; ₹1 Cr</option>
                        <option className="bg-[#0a0a0a]" value="Not Sure">Not Sure</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm text-gray-400">Timeline</label>
                      <select
                        value={formData.timeline}
                        onChange={(e) => update("timeline", e.target.value)}
                        className="flex h-10 w-full rounded-md border border-gray-700 bg-transparent px-3 py-2 text-sm text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-500"
                      >
                        <option className="bg-[#0a0a0a]" value="">Select timeline</option>
                        <option className="bg-[#0a0a0a]" value="ASAP">ASAP</option>
                        <option className="bg-[#0a0a0a]" value="1-3 months">1-3 months</option>
                        <option className="bg-[#0a0a0a]" value="3-6 months">3-6 months</option>
                        <option className="bg-[#0a0a0a]" value="6-12 months">6-12 months</option>
                        <option className="bg-[#0a0a0a]" value="Just exploring">Just exploring</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm text-gray-400">Describe Your Challenges or Requirements *</label>
                      <textarea
                        required
                        value={formData.challenges}
                        onChange={(e) => update("challenges", e.target.value)}
                        className="flex min-h-[120px] w-full rounded-md border border-gray-700 bg-transparent px-3 py-2 text-sm text-white placeholder:text-gray-600 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-500"
                        placeholder="Tell us about your infrastructure needs, current challenges, or goals..."
                      />
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-4">
                    <h2 className="text-xl font-bold">{steps[3].title}</h2>
                    <p className="text-sm text-gray-500 mb-4">{steps[3].subtitle}</p>
                    <div className="rounded-lg border border-gray-800 divide-y divide-gray-800 text-sm">
                      {[
                        { label: "Full Name", value: formData.name },
                        { label: "Email", value: formData.email },
                        { label: "Phone", value: formData.phone },
                        { label: "Designation", value: formData.designation || "—" },
                        { label: "Company", value: formData.company },
                        { label: "Team Size", value: formData.teamSize || "—" },
                        { label: "Service Interest", value: formData.serviceInterest },
                        { label: "Budget", value: formData.budget || "—" },
                        { label: "Timeline", value: formData.timeline || "—" },
                        { label: "Referral Source", value: formData.referral || "—" },
                      ].map((item) => (
                        <div key={item.label} className="flex justify-between py-2.5 px-4">
                          <span className="text-gray-500">{item.label}</span>
                          <span className="text-white font-medium">{item.value}</span>
                        </div>
                      ))}
                    </div>
                    <div className="rounded-lg border border-gray-800 p-4">
                      <p className="text-xs text-gray-500 mb-1">Challenges / Requirements</p>
                      <p className="text-sm">{formData.challenges}</p>
                    </div>
                  </div>
                )}

                <div className="flex justify-between mt-8 pt-6 border-t border-gray-800">
                  {step > 0 ? (
                    <Button type="button" variant="outline" className="border-gray-700" onClick={() => setStep((s) => s - 1)}>
                      <ArrowLeft className="mr-2 h-4 w-4" />
                      Back
                    </Button>
                  ) : (
                    <div />
                  )}
                  <Button type="submit" variant="default" className="bg-blue-600 hover:bg-blue-500 group" disabled={!canProceed()}>
                    {step === steps.length - 1 ? (
                      <>
                        Submit Request
                        <CheckCircle className="ml-2 h-4 w-4" />
                      </>
                    ) : (
                      <>
                        Continue
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <CTASection
        title="Prefer to Talk Now?"
        description="Call us directly at +91 96208 90999 for an immediate discussion."
        primaryCta={{ text: "Call Us Now", href: "tel:+919620890999" }}
      />
    </>
  )
}
