"use client"

import { motion } from "framer-motion"
import { ArrowRight, TrendingUp, Clock, Shield } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { CaseStudy } from "@/types"
import { staggerItem } from "@/components/shared/StaggerContainer"

interface CaseStudyCardProps {
  study: CaseStudy
}

const categoryIcons: Record<string, any> = {
  migration: TrendingUp,
  security: Shield,
  infrastructure: Clock,
}

export default function CaseStudyCard({ study }: CaseStudyCardProps) {
  const CategoryIcon = categoryIcons[study.category] || TrendingUp

  return (
    <motion.div
      variants={staggerItem}
      className="group relative rounded-xl border border-border bg-card overflow-hidden hover:border-primary/30 transition-all duration-500"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      <div className="p-6 relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <CategoryIcon className="h-5 w-5 text-primary" />
          </div>
          <div>
            <Badge variant="outline" className="text-xs">
              {study.industry}
            </Badge>
          </div>
        </div>

        <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
          {study.title}
        </h3>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {study.problem.slice(0, 120)}...
        </p>

        <div className="grid grid-cols-2 gap-3 mb-4">
          {study.outcomes.slice(0, 2).map((outcome) => (
            <div
              key={outcome.metric}
              className="rounded-lg bg-muted/50 p-3 text-center"
            >
              <p className="text-lg font-bold text-primary">{outcome.value}</p>
              <p className="text-xs text-muted-foreground">{outcome.metric}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {study.tools.slice(0, 4).map((tool) => (
            <span
              key={tool}
              className="text-xs text-muted-foreground bg-muted/30 px-2 py-0.5 rounded"
            >
              {tool}
            </span>
          ))}
        </div>

        <a
          href={`/case-studies/${study.slug}`}
          className="inline-flex items-center gap-1 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0"
        >
          Read case study
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </motion.div>
  )
}
