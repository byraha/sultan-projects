"use client"

import Image from "next/image"
import { X, ChevronDown } from "lucide-react"
import { motion } from "framer-motion"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface MobileNavProps {
  items: any[]
  onClose: () => void
}

export default function MobileNav({ items, onClose }: MobileNavProps) {
  const [expanded, setExpanded] = useState<string | null>(null)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 lg:hidden"
    >
      <div className="absolute inset-0 bg-[#0a0a0a]/98 backdrop-blur-xl" />
      <div className="relative h-full overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b border-gray-800">
          <div className="flex items-center gap-2">
            <Image src="/logo.png" alt="InspireIT" width={28} height={10} className="h-6 w-auto" />
            <span className="text-base font-semibold">
              Inspire<span className="text-blue-400">IT</span>
            </span>
          </div>
          <button onClick={onClose} className="p-2">
            <X className="h-6 w-6" />
          </button>
        </div>
        <nav className="p-4 space-y-1">
          {items.map((item) => (
            <div key={item.label}>
              {item.children ? (
                <>
                  <button
                    onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                    className="flex w-full items-center justify-between px-3 py-3 text-sm font-medium text-white rounded-md hover:bg-gray-800/50 transition-colors"
                  >
                    {item.label}
                    <ChevronDown className={cn("h-4 w-4 transition-transform", expanded === item.label && "rotate-180")} />
                  </button>
                  {expanded === item.label && (
                    <div className="ml-4 space-y-2 pb-2">
                      {item.children.map((cat: any) => (
                        <div key={cat.name}>
                          <p className="text-xs font-semibold text-blue-400 uppercase tracking-wider px-3 py-1">
                            {cat.name}
                          </p>
                          {cat.services.map((svc: any) => (
                            <a
                              key={svc.id}
                              href={svc.link}
                              onClick={onClose}
                              className="block px-3 py-2 text-sm text-gray-400 hover:text-white rounded-md hover:bg-gray-800/50 transition-colors"
                            >
                              {svc.title}
                            </a>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <a
                  href={item.href}
                  onClick={onClose}
                  className="block px-3 py-3 text-sm font-medium text-white rounded-md hover:bg-gray-800/50 transition-colors"
                >
                  {item.label}
                </a>
              )}
            </div>
          ))}
        </nav>
        <div className="p-4 border-t border-gray-800 space-y-3">
          <a href="tel:+919620890999" className="flex items-center justify-center gap-2 text-sm text-gray-400">
            +91 96208 90999
          </a>
          <Button variant="default" className="w-full bg-blue-600 hover:bg-blue-500" asChild>
            <a href="/consultation" onClick={onClose}>Book Consultation</a>
          </Button>
        </div>
      </div>
    </motion.div>
  )
}
