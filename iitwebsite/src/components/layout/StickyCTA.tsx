"use client"

import { Calendar, ArrowUp } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function StickyCTA() {
  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden">
        <div className="bg-[#0a0a0a]/95 backdrop-blur-sm border-t border-gray-800/60 px-4 py-3">
          <div className="flex gap-3">
            <Button variant="default" size="default" className="flex-1 text-sm bg-blue-600 hover:bg-blue-500" asChild>
              <a href="/consultation">
                <Calendar className="mr-1.5 h-4 w-4" />
                Book Consultation
              </a>
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-10 w-10 shrink-0 border-gray-700"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <ArrowUp className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="fixed bottom-8 right-8 z-40 hidden lg:block">
        <Button variant="default" size="xl" className="bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-600/20" asChild>
          <a href="/consultation">
            <Calendar className="mr-2 h-5 w-5" />
            Free Consultation
          </a>
        </Button>
      </div>
    </>
  )
}
