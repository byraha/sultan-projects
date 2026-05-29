import { Industry } from "@/types"

export const industries: Industry[] = [
  {
    id: "healthcare",
    title: "Healthcare",
    description: "HIPAA-compliant cloud infrastructure, AI-powered diagnostics pipelines, and secure patient data management for hospitals and clinics.",
    icon: "HeartPulse",
    challenges: ["Patient data security & HIPAA compliance", "Legacy system integration", "24/7 system availability", "Telehealth infrastructure"],
    solutions: ["Azure HIPAA-compliant environment", "HL7/FHIR integration", "Disaster recovery with RPO < 15 min", "Secure video conferencing"],
  },
  {
    id: "education",
    title: "Education",
    description: "Scalable cloud infrastructure for campuses, LMS deployment, identity management for students and faculty, and collaborative tools.",
    icon: "GraduationCap",
    challenges: ["Multi-campus connectivity", "Student data management", "Remote learning infrastructure", "Budget optimization"],
    solutions: ["Azure Virtual WAN", "Microsoft 365 Education", "Azure AD for identity", "Intune device management"],
  },
  {
    id: "retail",
    title: "Retail",
    description: "Multi-site networking, PCI DSS compliance, inventory management systems, and e-commerce infrastructure for retail chains.",
    icon: "ShoppingBag",
    challenges: ["Multi-location connectivity", "Payment security (PCI DSS)", "Inventory system integration", "Peak load management"],
    solutions: ["SD-WAN architecture", "PCI DSS certified environment", "Azure SQL for inventory", "Auto-scaling infrastructure"],
  },
  {
    id: "manufacturing",
    title: "Manufacturing",
    description: "Industrial IoT integration, edge computing, supply chain automation, and secure OT/IT convergence for manufacturers.",
    icon: "Factory",
    challenges: ["OT/IT network convergence", "IoT device management", "Supply chain visibility", "Production data analytics"],
    solutions: ["Azure IoT Hub", "Edge computing deployment", "Power BI dashboards", "Defender for IoT"],
  },
  {
    id: "financial-services",
    title: "Financial Services",
    description: "Regulatory-compliant cloud platforms, real-time transaction processing, AI-driven fraud detection, and SOC 2 certified infrastructure.",
    icon: "Landmark",
    challenges: ["Regulatory compliance (RBI, SOC 2)", "Fraud detection", "High-frequency transactions", "Data sovereignty"],
    solutions: ["Azure confidential computing", "AI fraud detection", "Azure Cosmos DB", "Multi-region deployment"],
  },
  {
    id: "startups",
    title: "Startups & SMBs",
    description: "Scalable cloud infrastructure, managed IT services, and cost-optimized solutions designed for fast-growing companies.",
    icon: "Rocket",
    challenges: ["Limited IT budget", "Rapid scaling needs", "Security expertise gap", "Infrastructure complexity"],
    solutions: ["Startup-optimized Azure credits", "Managed services", "Auto-scaling architecture", "Pay-as-you-grow model"],
  },
]
