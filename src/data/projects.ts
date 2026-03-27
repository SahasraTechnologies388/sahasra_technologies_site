export interface Project {
  id: string;
  title: string;
  description: string;
  category: "ai" | "database" | "cloud" | "development";
  tags: string[];
  status: "completed";
}

export const projects: Project[] = [
  // AI & Automation Projects
  {
    id: "smart-home-n8n",
    title: "Autonomous AI Agent: Smart Home Device Control with n8n",
    description: "AI-powered smart home control system using n8n automation and LLM agents.",
    category: "ai",
    tags: ["n8n", "AI Agent", "IoT", "Automation"],
    status: "completed",
  },
  {
    id: "whatsapp-bot",
    title: "n8n AI Agent for WhatsApp Business Chat Automation",
    description: "Automated WhatsApp business chat using AI agents for customer support and lead generation.",
    category: "ai",
    tags: ["WhatsApp", "n8n", "LLM", "Business"],
    status: "completed",
  },
  {
    id: "telegram-bot",
    title: "Telegram Bot with AI Agent: Customer Support & Lead Generation",
    description: "Intelligent Telegram bot with AI backend for automated customer support and sales.",
    category: "ai",
    tags: ["Telegram", "AI", "Customer Support", "Leads"],
    status: "completed",
  },
  {
    id: "sales-automation",
    title: "n8n Sales Automation: AI-Powered Lead Qualification & Follow-up",
    description: "Complete sales pipeline automation with AI-driven lead scoring and follow-up sequences.",
    category: "ai",
    tags: ["n8n", "Sales", "CRM", "AI"],
    status: "completed",
  },
  {
    id: "instagram-automation",
    title: "AI Instagram Content Creator & Auto-Poster",
    description: "Automated Instagram content generation and scheduling using AI and n8n.",
    category: "ai",
    tags: ["Instagram", "n8n", "Content AI", "Social Media"],
    status: "completed",
  },
  {
    id: "email-ai-agent",
    title: "AI Email Agent: Automated Inbox Management & Responses",
    description: "LLM-powered email agent that reads, categorizes, and responds to emails automatically.",
    category: "ai",
    tags: ["Email", "LLM", "Automation", "Productivity"],
    status: "completed",
  },
  // Database Projects
  {
    id: "postgres-ha",
    title: "PostgreSQL Patroni HA Cluster — 3-Node Setup",
    description: "High-availability PostgreSQL cluster using Patroni, etcd, and HAProxy for zero-downtime failover.",
    category: "database",
    tags: ["PostgreSQL", "Patroni", "HA", "etcd"],
    status: "completed",
  },
  {
    id: "mongodb-sharding",
    title: "MongoDB Sharded Cluster for E-Commerce Platform",
    description: "Horizontally scaled MongoDB sharding architecture handling millions of daily transactions.",
    category: "database",
    tags: ["MongoDB", "Sharding", "E-Commerce", "Scale"],
    status: "completed",
  },
  {
    id: "tidb-migration",
    title: "MySQL to TiDB Migration for FinTech Startup",
    description: "Zero-downtime migration from MySQL to TiDB for HTAP workloads in a financial application.",
    category: "database",
    tags: ["TiDB", "MySQL", "Migration", "FinTech"],
    status: "completed",
  },
  {
    id: "clickhouse-analytics",
    title: "ClickHouse Real-Time Analytics Dashboard",
    description: "Multi-billion row analytics platform with sub-second query response using ClickHouse.",
    category: "database",
    tags: ["ClickHouse", "Analytics", "Real-time", "OLAP"],
    status: "completed",
  },
  {
    id: "redis-cache",
    title: "Redis Cluster Caching Layer — 10x API Performance",
    description: "Redis cluster implementation reducing database load by 90% and boosting API response 10x.",
    category: "database",
    tags: ["Redis", "Caching", "Performance", "API"],
    status: "completed",
  },
  {
    id: "elasticsearch-search",
    title: "Elasticsearch Full-Text Search for Healthcare Platform",
    description: "Scalable Elasticsearch cluster powering medical record search for 500k+ patients.",
    category: "database",
    tags: ["Elasticsearch", "Healthcare", "Full-Text Search"],
    status: "completed",
  },
  // Cloud Infrastructure Projects
  {
    id: "kubernetes-deploy",
    title: "Kubernetes Microservices Deployment — 50+ Services",
    description: "Full Kubernetes orchestration for a microservices architecture with auto-scaling and monitoring.",
    category: "cloud",
    tags: ["Kubernetes", "Microservices", "Docker", "DevOps"],
    status: "completed",
  },
  {
    id: "proxmox-virt",
    title: "Proxmox Virtualization Infrastructure — 200 VMs",
    description: "Enterprise Proxmox cluster managing 200+ VMs with Ceph distributed storage.",
    category: "cloud",
    tags: ["Proxmox", "Virtualization", "Ceph", "Enterprise"],
    status: "completed",
  },
  {
    id: "docker-migration",
    title: "Legacy App Docker Containerization & Migration",
    description: "Full containerization of a 10-year-old monolith into Docker microservices with CI/CD.",
    category: "cloud",
    tags: ["Docker", "CI/CD", "Migration", "DevOps"],
    status: "completed",
  },
  // Development Projects
  {
    id: "healthcare-his",
    title: "Hospital Information System (HIS) — Full Stack",
    description: "Comprehensive hospital management system for patient records, billing, and clinical workflows.",
    category: "development",
    tags: ["Healthcare", "Next.js", "PostgreSQL", "HIS"],
    status: "completed",
  },
  {
    id: "real-estate",
    title: "AI-Powered Real Estate Platform",
    description: "Property listing platform with AI price prediction, virtual tours, and automated lead follow-up.",
    category: "development",
    tags: ["Real Estate", "AI", "Next.js", "Maps"],
    status: "completed",
  },
  {
    id: "finance-crm",
    title: "FinTech CRM with AI Sales Intelligence",
    description: "Custom CRM for financial advisors with AI-powered insights and automated client communication.",
    category: "development",
    tags: ["FinTech", "CRM", "AI", "React"],
    status: "completed",
  },
];

export const projectCategories = [
  { id: "all", label: "All Projects" },
  { id: "ai", label: "AI & Automation" },
  { id: "database", label: "Database Solutions" },
  { id: "cloud", label: "Cloud Infrastructure" },
  { id: "development", label: "Development" },
];

export const projectStats = [
  { value: "250+", label: "Projects Completed" },
  { value: "75+", label: "AI Implementations" },
  { value: "120+", label: "Database Solutions" },
  { value: "99.9%", label: "Success Rate" },
];
