"use client"

import PageHeader from "@/components/sections/PageHeader"
import CTASection from "@/components/sections/CTASection"
import StaggerContainer from "@/components/shared/StaggerContainer"
import BlogCard from "@/components/cards/BlogCard"
import { blogPosts } from "@/data/blog-posts"
import Link from "next/link"

const tags = ["All", "Cloud", "Security", "AI", "DevOps", "Infrastructure", "Enterprise IT"]

export default function BlogPage() {
  return (
    <>
      <PageHeader
        badge="Blog"
        title="Insights from the Front Line of Enterprise IT"
        description="Architecture patterns, deployment strategies, and engineering deep-dives from the team that builds India's enterprise infrastructure."
      />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {blogPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </StaggerContainer>
        </div>
      </section>

      <CTASection
        title="Never Miss an Insight"
        description="Get the latest architecture guides, security advisories, and engineering deep-dives delivered to your inbox."
        primaryCta={{ text: "Subscribe to Our Newsletter", href: "/contact" }}
      />
    </>
  )
}
