"use client"

import { LucideIcon } from "lucide-react"
import { motion } from "framer-motion"
import * as icons from "lucide-react"
import { staggerItem } from "@/components/shared/StaggerContainer"
import { Service } from "@/types"

const iconMap: Record<string, LucideIcon> = icons as any

interface ServiceCardProps {
  service: Service
}

export default function ServiceCard({ service }: ServiceCardProps) {
  const Icon = iconMap[service.icon] || icons.Cloud

  return (
    <motion.div
      variants={staggerItem}
      className="group rounded-lg border border-gray-800 bg-card p-5 hover:border-gray-600 transition-colors"
    >
      <div className="flex items-center gap-3 mb-3">
        <Icon className="h-5 w-5 text-blue-400" />
        <h3 className="font-semibold text-sm">{service.title}</h3>
      </div>
      <p className="text-sm text-gray-500 leading-relaxed mb-3">
        {service.description}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {service.features.slice(0, 3).map((f) => (
          <span
            key={f}
            className="text-xs text-gray-600 bg-gray-800/50 px-2 py-0.5 rounded"
          >
            {f}
          </span>
        ))}
        {service.features.length > 3 && (
          <span className="text-xs text-gray-600 bg-gray-800/50 px-2 py-0.5 rounded">
            +{service.features.length - 3}
          </span>
        )}
      </div>
    </motion.div>
  )
}
