export interface Service {
  id: string
  title: string
  description: string
  icon: string
  category: string
  features: string[]
  link: string
}

export interface CaseStudyOutcome {
  metric: string
  value: string
  description: string
}

export interface CaseStudy {
  slug: string
  title: string
  client: string
  industry: string
  problem: string
  approach: string
  solution: string
  timeline: string
  outcomes: CaseStudyOutcome[]
  tools: string[]
  category: string
  image: string
  content: string
}

export interface Testimonial {
  name: string
  role: string
  company: string
  content: string
  avatar: string
}

export interface TeamMember {
  name: string
  role: string
  bio: string
  image: string
}

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  content: string
  author: string
  date: string
  category: string
  tags: string[]
  image: string
  readTime: string
}

export interface Career {
  id: string
  title: string
  department: string
  location: string
  type: string
  experience: string
  description: string
  requirements: string[]
}

export interface FAQ {
  question: string
  answer: string
}

export interface Metric {
  value: number
  suffix: string
  label: string
  prefix?: string
}

export interface Industry {
  id: string
  title: string
  description: string
  icon: string
  challenges: string[]
  solutions: string[]
}

export interface ServiceCategory {
  name: string
  description: string
  services: Service[]
}
