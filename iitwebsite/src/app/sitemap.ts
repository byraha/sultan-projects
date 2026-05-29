import { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://inspireit.in"

  const staticPages = [
    { url: baseUrl, priority: 1.0, changeFrequency: "weekly" as const },
    { url: `${baseUrl}/services`, priority: 0.9, changeFrequency: "weekly" as const },
    { url: `${baseUrl}/cloud-solutions`, priority: 0.9, changeFrequency: "weekly" as const },
    { url: `${baseUrl}/cybersecurity`, priority: 0.9, changeFrequency: "weekly" as const },
    { url: `${baseUrl}/managed-it-services`, priority: 0.9, changeFrequency: "weekly" as const },
    { url: `${baseUrl}/ai-automation`, priority: 0.9, changeFrequency: "weekly" as const },
    { url: `${baseUrl}/devops-infrastructure`, priority: 0.9, changeFrequency: "weekly" as const },
    { url: `${baseUrl}/training`, priority: 0.8, changeFrequency: "weekly" as const },
    { url: `${baseUrl}/case-studies`, priority: 0.8, changeFrequency: "weekly" as const },
    { url: `${baseUrl}/industries`, priority: 0.7, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/about`, priority: 0.7, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/contact`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/blog`, priority: 0.8, changeFrequency: "weekly" as const },
    { url: `${baseUrl}/careers`, priority: 0.6, changeFrequency: "weekly" as const },
    { url: `${baseUrl}/consultation`, priority: 1.0, changeFrequency: "monthly" as const },
  ]

  // In production, these would come from the data files dynamically
  const caseStudySlugs = [
    "azure-migration-enterprise",
    "soc-deployment",
    "multi-site-vpn",
    "managed-it-transformation",
    "ai-automation-implementation",
  ]

  const blogSlugs = [
    "azure-cost-optimization-2025",
    "soc-vs-mdr-which-one",
    "kubernetes-production-best-practices",
    "ai-automation-enterprise-guide",
    "hybrid-cloud-strategy-2025",
    "zero-trust-architecture-implementation",
  ]

  const caseStudyPages = caseStudySlugs.map((slug) => ({
    url: `${baseUrl}/case-studies/${slug}`,
    priority: 0.7,
    changeFrequency: "monthly" as const,
  }))

  const blogPages = blogSlugs.map((slug) => ({
    url: `${baseUrl}/blog/${slug}`,
    priority: 0.6,
    changeFrequency: "monthly" as const,
  }))

  return [...staticPages, ...caseStudyPages, ...blogPages]
}
