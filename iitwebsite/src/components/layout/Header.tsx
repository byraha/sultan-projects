"use client"

import { useState } from "react"
import Image from "next/image"
import { Menu, X, ChevronDown, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import MobileNav from "./MobileNav"
import { serviceCategories } from "@/data/services"

const navItems = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: serviceCategories,
  },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Training", href: "/training" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="absolute inset-0 bg-[#0a0a0a]/90 backdrop-blur-sm border-b border-gray-800/60" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">
          <a href="/" className="flex items-center gap-3">
            <Image src="/logo.png" alt="InspireIT" width={72} height={28} className="h-16 w-auto rounded-lg" />
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <a
                  href={item.href}
                  className={cn(
                    "flex items-center gap-1 px-3 py-2 text-sm text-gray-400 hover:text-white transition-colors rounded-md",
                    item.children && "cursor-default"
                  )}
                >
                  {item.label}
                  {item.children && (
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-200",
                        openDropdown === item.label && "rotate-180"
                      )}
                    />
                  )}
                </a>
                {item.children && openDropdown === item.label && (
                  <div className="absolute top-full left-0 pt-2">
                    <div className="w-[580px] rounded-lg border border-gray-800 bg-[#111] shadow-2xl shadow-black/50 overflow-hidden">
                      <div className="p-4">
                        <div className="grid grid-cols-2 gap-1">
                          {item.children.slice(0, 6).map((category) => (
                            <div key={category.name} className="p-2">
                              <p className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-2">
                                {category.name}
                              </p>
                              <ul className="space-y-1">
                                {category.services.slice(0, 3).map((service) => (
                                  <li key={service.id}>
                                    <a
                                      href={service.link}
                                      className="block text-sm text-gray-400 hover:text-white transition-colors py-1"
                                    >
                                      {service.title}
                                    </a>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="border-t border-gray-800 p-3 bg-gray-900/30">
                        <a
                          href="/consultation"
                          className="flex items-center justify-between text-sm text-blue-400 hover:text-blue-300 transition-colors"
                        >
                          <span>Need help choosing?</span>
                          <span>Book a free consultation →</span>
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+919620890999"
              className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span>+91 96208 90999</span>
            </a>
            <Button variant="default" size="sm" className="bg-blue-600 hover:bg-blue-500 text-sm" asChild>
              <a href="/consultation">Book Consultation</a>
            </Button>
          </div>

          <button className="lg:hidden p-2 text-white" onClick={() => setMobileOpen(true)}>
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      {mobileOpen && <MobileNav items={navItems} onClose={() => setMobileOpen(false)} />}
    </header>
  )
}
