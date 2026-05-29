"use client"

import { useParams, notFound } from "next/navigation"
import { ArrowLeft, Calendar, Clock, Tag, User, ChevronRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import CTASection from "@/components/sections/CTASection"
import { blogPosts } from "@/data/blog-posts"
import Link from "next/link"
import { blogPosts as allPosts } from "@/data/blog-posts"

export default function BlogPostPage() {
  const params = useParams()
  const slug = params.slug as string

  const post = blogPosts.find((p) => p.slug === slug)
  if (!post) notFound()

  const related = allPosts.filter((p) => p.slug !== slug).slice(0, 3)

  return (
    <>
      <section className="py-16 border-b border-gray-800/60">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <Link href="/blog" className="inline-flex items-center text-sm text-gray-500 hover:text-blue-400 transition-colors mb-8">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Blog
          </Link>
          <div className="flex flex-wrap items-center gap-2 text-xs text-gray-600 mb-4">
            <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {post.date}</span>
            <span className="w-1 h-1 rounded-full bg-gray-700" />
            <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {post.readTime}</span>
            <span className="w-1 h-1 rounded-full bg-gray-700" />
            <span className="flex items-center gap-1"><User className="h-3 w-3" /> {post.author}</span>
          </div>
          <div className="flex flex-wrap gap-1.5 mb-4">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
            ))}
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold tracking-tight mb-4">{post.title}</h1>
          <p className="text-gray-500 leading-relaxed">{post.excerpt}</p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <div className="prose prose-invert max-w-none">
            {post.content.split('\n').map((paragraph, i) => {
              if (paragraph.startsWith('## ')) {
                return <h2 key={i} className="text-xl font-bold mt-8 mb-4">{paragraph.replace('## ', '')}</h2>
              }
              if (paragraph.startsWith('- **')) {
                const match = paragraph.match(/- \*\*(.+?)\*\*[：:]\s*(.+)/)
                if (match) {
                  return (
                    <div key={i} className="mb-2">
                      <strong>{match[1]}:</strong> {match[2]}
                    </div>
                  )
                }
              }
              if (paragraph.startsWith('- ')) {
                return (
                  <li key={i} className="text-gray-500 ml-4 mb-1">{paragraph.replace('- ', '')}</li>
                )
              }
              if (paragraph.trim() === '') return <div key={i} className="h-4" />
              return <p key={i} className="text-gray-500 leading-relaxed mb-4">{paragraph}</p>
            })}
          </div>

          <div className="mt-12 pt-8 border-t border-gray-800">
            <div className="flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <span key={tag} className="text-xs text-gray-600 bg-gray-800/50 px-2 py-0.5 rounded flex items-center gap-1">
                  <Tag className="h-3 w-3" /> {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-16 border-t border-gray-800/60 bg-gray-900/20">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl font-bold mb-8">Related Articles</h2>
            <div className="grid md:grid-cols-3 gap-5">
              {related.map((r) => (
                <Link key={r.slug} href={`/blog/${r.slug}`} className="group rounded-lg border border-gray-800 bg-card p-5 hover:border-gray-600 transition-colors">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-gray-600 mb-2">
                    <span>{r.date}</span>
                    <span className="w-1 h-1 rounded-full bg-gray-700" />
                    <span>{r.readTime}</span>
                  </div>
                  <h3 className="font-semibold mb-1 group-hover:text-blue-400 transition-colors">{r.title}</h3>
                  <p className="text-sm text-gray-500">{r.excerpt.slice(0, 80)}...</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection
        title="Have a Project in Mind?"
        description="Let's discuss how we can help you architect, deploy, or manage your infrastructure."
        primaryCta={{ text: "Book a Consultation", href: "/consultation" }}
      />
    </>
  )
}
