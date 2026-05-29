"use client"

import { useState } from "react"
import { Mail, Phone, MapPin, Send, Clock, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import PageHeader from "@/components/sections/PageHeader"
import ScrollReveal from "@/components/shared/ScrollReveal"

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <PageHeader
        badge="Contact Us"
        title="Let's Build Something Enterprise-Grade"
        description="Have a project in mind? Our team of architects and engineers is ready to help."
      />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <ScrollReveal>
              <Badge className="mb-4">Get in Touch</Badge>
              <h2 className="text-3xl font-bold tracking-tight mb-6">Let&apos;s Discuss Your Next Project</h2>
              <div className="space-y-5 mb-8">
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-lg bg-blue-500/10 flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Visit Us</p>
                    <p className="text-sm text-gray-500">
                      3rd Floor, SAB Chamber, 103, above ICICI Bank,<br />
                      R.M.V. 2nd Stage, Bengaluru, Karnataka 560094
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-lg bg-blue-500/10 flex items-center justify-center shrink-0">
                    <Mail className="h-5 w-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Email Us</p>
                    <a href="mailto:info@inspireit.in" className="text-sm text-blue-400 hover:text-blue-300 transition-colors">info@inspireit.in</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-lg bg-blue-500/10 flex items-center justify-center shrink-0">
                    <Phone className="h-5 w-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Call Us</p>
                    <a href="tel:+919620890999" className="text-sm text-blue-400 hover:text-blue-300 transition-colors">+91 96208 90999</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-lg bg-blue-500/10 flex items-center justify-center shrink-0">
                    <Clock className="h-5 w-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Business Hours</p>
                    <p className="text-sm text-gray-500">Monday - Friday: 9:00 AM - 6:00 PM<br />SOC: 24/7/365</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="rounded-lg border border-gray-800 bg-card p-6 sm:p-8">
                {submitted ? (
                  <div className="text-center py-12">
                    <div className="h-14 w-14 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4">
                      <Send className="h-7 w-7 text-green-400" />
                    </div>
                    <h3 className="text-lg font-bold mb-2">Message Sent!</h3>
                    <p className="text-gray-500 mb-6">Thanks for reaching out. Our team will respond within 24 hours.</p>
                    <Button variant="outline" className="border-gray-700" onClick={() => setSubmitted(false)}>Send Another Message</Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <h3 className="font-semibold mb-4">Send Us a Message</h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-sm text-gray-400">Name *</label>
                        <Input required placeholder="Your name" />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-sm text-gray-400">Email *</label>
                        <Input required type="email" placeholder="you@company.com" />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm text-gray-400">Phone</label>
                      <Input placeholder="+91 9XXXXXXXXX" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm text-gray-400">Company</label>
                      <Input placeholder="Your company name" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm text-gray-400">Subject</label>
                      <select className="flex h-10 w-full rounded-md border border-gray-700 bg-transparent px-3 py-2 text-sm text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-500">
                        <option className="bg-[#0a0a0a]">Cloud Solutions</option>
                        <option className="bg-[#0a0a0a]">Cybersecurity</option>
                        <option className="bg-[#0a0a0a]">Managed IT Services</option>
                        <option className="bg-[#0a0a0a]">AI & Automation</option>
                        <option className="bg-[#0a0a0a]">DevOps & Infrastructure</option>
                        <option className="bg-[#0a0a0a]">Training</option>
                        <option className="bg-[#0a0a0a]">General Inquiry</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm text-gray-400">Message *</label>
                      <Textarea required placeholder="Tell us about your project..." className="min-h-[100px]" />
                    </div>
                    <Button type="submit" variant="default" className="w-full bg-blue-600 hover:bg-blue-500 group">
                      Send Message
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="rounded-lg border border-gray-800 overflow-hidden h-[250px] bg-card flex items-center justify-center">
            <div className="text-center">
              <MapPin className="h-8 w-8 text-blue-400 mx-auto mb-2" />
              <p className="text-sm text-gray-500">3rd Floor, SAB Chamber, 103, above ICICI Bank, R.M.V. 2nd Stage, Bengaluru</p>
              <a href="https://maps.google.com/?q=SAB+Chamber,+RMV+2nd+Stage,+Bangalore" target="_blank" rel="noopener noreferrer" className="text-sm text-blue-400 hover:text-blue-300 transition-colors mt-2 inline-block">
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
