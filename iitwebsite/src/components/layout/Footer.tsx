import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Mail, Phone, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

const footerLinks = [
  { label: "Services", href: "/services" },
  { label: "Cloud Solutions", href: "/cloud-solutions" },
  { label: "Cybersecurity", href: "/cybersecurity" },
  { label: "Managed IT Services", href: "/managed-it-services" },
  { label: "AI & Automation", href: "/ai-automation" },
  { label: "DevOps & Infrastructure", href: "/devops-infrastructure" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Training", href: "/training" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Blog", href: "/blog" },
  { label: "Careers", href: "/careers" },
]

export default function Footer() {
  return (
    <footer className="border-t border-gray-800/60 bg-gray-900/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-12">
            <div className="lg:col-span-2">
              <Link href="/" className="flex items-center gap-3 mb-4">
                <Image src="/logo.png" alt="InspireIT" width={32} height={12} className="h-7 w-auto" />
                <span className="text-base font-semibold tracking-tight">
                  Inspire<span className="text-blue-400">IT</span>
                </span>
              </Link>
              <p className="text-sm text-gray-500 leading-relaxed mb-6 max-w-xs">
                Enterprise cloud, security, and AI solutions built for modern businesses.
                Trusted by enterprises across India.
              </p>
              <Button variant="outline" size="sm" className="border-gray-700 text-gray-400" asChild>
                <a href="/consultation">
                  Book a Consultation
                  <ArrowRight className="ml-2 h-3.5 w-3.5" />
                </a>
              </Button>
            </div>

            <div className="lg:col-span-2">
              <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Quick Links</h4>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                {footerLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-sm text-gray-500 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-2">
              <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Contact</h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="https://maps.google.com/?q=SAB+Chamber,+RMV+2nd+Stage,+Bangalore"
                    className="flex items-start gap-3 text-sm text-gray-500 hover:text-white transition-colors"
                  >
                    <MapPin className="h-4 w-4 mt-0.5 text-blue-400 shrink-0" />
                    <span>
                      3rd Floor, SAB Chamber, 103, above ICICI Bank,<br />
                      R.M.V. 2nd Stage, Bengaluru, Karnataka 560094
                    </span>
                  </a>
                </li>
                <li>
                  <a href="mailto:info@inspireit.in" className="flex items-center gap-3 text-sm text-gray-500 hover:text-white transition-colors">
                    <Mail className="h-4 w-4 text-blue-400 shrink-0" />
                    info@inspireit.in
                  </a>
                </li>
                <li>
                  <a href="tel:+919620890999" className="flex items-center gap-3 text-sm text-gray-500 hover:text-white transition-colors">
                    <Phone className="h-4 w-4 text-blue-400 shrink-0" />
                    +91 96208 90999
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <Separator className="bg-gray-800/60" />

        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">
            &copy; {new Date().getFullYear()} InspireIT. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-xs text-gray-600 hover:text-gray-400 transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs text-gray-600 hover:text-gray-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
