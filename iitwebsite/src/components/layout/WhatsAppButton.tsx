"use client"

import { MessageCircle } from "lucide-react"
import { motion } from "framer-motion"

const PHONE_NUMBER = "919620890999"
const MESSAGE = "Hi! I'd like to learn more about InspireIT's services."

export default function WhatsAppButton() {
  return (
    <motion.a
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring" }}
      href={`https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(MESSAGE)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 left-8 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
    >
      <MessageCircle className="h-6 w-6 text-white" />
    </motion.a>
  )
}
