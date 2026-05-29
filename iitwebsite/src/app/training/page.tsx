"use client"

import { CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import PageHeader from "@/components/sections/PageHeader"
import CTASection from "@/components/sections/CTASection"
import AnimatedSection from "@/components/shared/AnimatedSection"
import StaggerContainer from "@/components/shared/StaggerContainer"
import ScrollReveal from "@/components/shared/ScrollReveal"

const courses = [
  {
    title: "Microsoft Azure Certification Track",
    level: "AZ-900, AZ-104, AZ-305",
    duration: "8 weeks",
    type: "Instructor-led + Labs",
    features: ["Hands-on Azure labs", "Real-world scenarios", "Exam preparation", "Practice tests"],
  },
  {
    title: "AWS Certification Track",
    level: "Cloud Practitioner, SA Associate, SA Professional",
    duration: "8 weeks",
    type: "Instructor-led + Labs",
    features: ["AWS hands-on labs", "Architecture workshops", "Exam cram sessions", "Mock exams"],
  },
  {
    title: "DevOps Engineering Program",
    level: "Docker, K8s, Terraform, CI/CD",
    duration: "12 weeks",
    type: "Project-based",
    features: ["Live projects", "CI/CD pipeline builds", "K8s cluster deployment", "Portfolio review"],
  },
  {
    title: "Cybersecurity Professional Track",
    level: "SOC, SIEM, EDR, Compliance",
    duration: "10 weeks",
    type: "Instructor-led + Labs",
    features: ["SOC simulator labs", "SIEM configuration", "Incident response drills", "CTF exercises"],
  },
  {
    title: "Cloud Engineering Foundation",
    level: "Beginner to Intermediate",
    duration: "6 weeks",
    type: "Self-paced + Mentorship",
    features: ["Cloud fundamentals", "Linux & networking", "Scripting basics", "Career guidance"],
  },
  {
    title: "AI & Machine Learning Bootcamp",
    level: "Azure AI, OpenAI, ML",
    duration: "10 weeks",
    type: "Project-based",
    features: ["Azure OpenAI labs", "RAG architecture", "Model deployment", "Capstone project"],
  },
]

export default function TrainingPage() {
  return (
    <>
      <PageHeader
        badge="Training & Certification"
        title="Cloud, DevOps & AI Training Programs"
        description="Job-oriented training programs designed by industry experts. Hands-on labs, real projects, and certification preparation."
        cta={{ text: "Explore Programs", href: "#courses" }}
      />

      <AnimatedSection className="py-20 border-y border-gray-800/60 bg-gray-900/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "500+", label: "Students Trained" },
              { value: "85%", label: "Placement Rate" },
              { value: "12+", label: "Certification Tracks" },
              { value: "4.8/5", label: "Student Rating" },
            ].map((stat) => (
              <ScrollReveal key={stat.label}>
                <div className="text-center">
                  <p className="text-2xl font-bold text-blue-400 mb-1">{stat.value}</p>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </StaggerContainer>
        </div>
      </AnimatedSection>

      <AnimatedSection id="courses" className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal className="mb-12">
            <Badge className="mb-4">Our Programs</Badge>
            <h2 className="text-3xl font-bold tracking-tight">Industry-Driven Curriculum</h2>
            <p className="text-gray-500 max-w-xl mt-2">Every program is designed with input from our enterprise clients to ensure you learn what the industry actually needs.</p>
          </ScrollReveal>
          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {courses.map((course) => (
              <ScrollReveal key={course.title}>
                <div className="rounded-lg border border-gray-800 bg-card p-5 hover:border-gray-600 transition-colors h-full flex flex-col">
                  <div className="shrink-0">
                    <Badge variant="secondary" className="mb-2">{course.type}</Badge>
                    <h3 className="font-semibold mb-1">{course.title}</h3>
                    <p className="text-xs text-gray-500 mb-1">{course.level}</p>
                    <p className="text-xs text-blue-400 mb-4">{course.duration}</p>
                  </div>
                  <ul className="space-y-1.5 flex-1 mb-5">
                    {course.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-gray-400">
                        <CheckCircle className="h-3.5 w-3.5 text-blue-400 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline" className="w-full text-sm border-gray-700" size="sm">
                    Learn More
                  </Button>
                </div>
              </ScrollReveal>
            ))}
          </StaggerContainer>
        </div>
      </AnimatedSection>

      <CTASection
        title="Ready to Level Up Your Career?"
        description="Join 500+ professionals who have transformed their careers through our programs."
        primaryCta={{ text: "Enroll Now", href: "/consultation" }}
        secondaryCta={{ text: "Download Brochure", href: "/contact" }}
      />
    </>
  )
}
