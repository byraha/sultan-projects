"use client"

import { motion } from "framer-motion"
import { staggerItem } from "@/components/shared/StaggerContainer"
import { TeamMember } from "@/types"

interface TeamCardProps {
  member: TeamMember
}

export default function TeamCard({ member }: TeamCardProps) {
  return (
    <motion.div
      variants={staggerItem}
      className="group relative rounded-xl border border-border bg-card p-6 hover:border-primary/30 transition-all duration-500"
    >
      <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      <div className="relative z-10 text-center">
        <div className="h-20 w-20 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
          {member.name.split(" ").map((n) => n[0]).join("")}
        </div>
        <h3 className="text-lg font-semibold mb-1">{member.name}</h3>
        <p className="text-sm text-primary mb-3">{member.role}</p>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {member.bio}
        </p>
      </div>
    </motion.div>
  )
}
