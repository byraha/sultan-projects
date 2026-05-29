import { Metric } from "@/types"

export const metrics: Metric[] = [
  { value: 500, suffix: "+", label: "Enterprise Clients Served" },
  { value: 99, suffix: "%", label: "Infrastructure Uptime SLA" },
  { value: 50, prefix: "₹", suffix: "Cr+", label: "Client Cost Savings" },
  { value: 200, suffix: "+", label: "Cloud Certifications" },
]
