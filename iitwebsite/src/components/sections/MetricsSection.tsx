"use client"

import AnimatedCounter from "@/components/shared/AnimatedCounter"
import AnimatedSection from "@/components/shared/AnimatedSection"
import { Metric } from "@/types"

interface MetricsSectionProps {
  metrics: Metric[]
  title?: string
}

export default function MetricsSection({ metrics, title }: MetricsSectionProps) {
  return (
    <AnimatedSection className="py-20 border-y border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {title && (
          <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground text-center mb-12">
            {title}
          </p>
        )}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {metrics.map((metric, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-2">
                <AnimatedCounter
                  value={metric.value}
                  suffix={metric.suffix}
                  prefix={metric.prefix}
                />
              </div>
              <p className="text-sm text-muted-foreground">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}
