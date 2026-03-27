export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  readTime: string;
  date: string;
  slug: string;
  icon: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: "b1",
    title: "PostgreSQL Patroni HA Cluster Setup — Complete 2025 Guide",
    excerpt:
      "Step-by-step guide to setting up a production-grade PostgreSQL high-availability cluster using Patroni, etcd, and HAProxy. Covers automatic failover, monitoring, and disaster recovery.",
    category: "PostgreSQL",
    tags: ["PostgreSQL", "Patroni", "HA", "DevOps"],
    readTime: "18 min read",
    date: "2024-12-15",
    slug: "postgresql-patroni-ha-cluster-2025",
    icon: "Server",
  },
  {
    id: "b2",
    title: "n8n AI Agents: Build Your First Autonomous Workflow",
    excerpt:
      "Learn how to build intelligent AI agents with n8n that can reason, plan, and execute multi-step tasks. Integrate with GPT-4, Claude, and open-source LLMs.",
    category: "AI Automation",
    tags: ["n8n", "AI Agent", "LLM", "Automation"],
    readTime: "14 min read",
    date: "2024-12-08",
    slug: "n8n-ai-agents-autonomous-workflows",
    icon: "Bot",
  },
  {
    id: "b3",
    title: "MongoDB Sharding Strategy: When, Why, and How",
    excerpt:
      "Demystifying MongoDB sharding — choosing shard keys, avoiding hotspots, and scaling your cluster across billions of documents without downtime.",
    category: "MongoDB",
    tags: ["MongoDB", "Sharding", "Performance", "Scale"],
    readTime: "20 min read",
    date: "2024-11-28",
    slug: "mongodb-sharding-strategy-guide",
    icon: "Database",
  },
  {
    id: "b4",
    title: "Docker + PostgreSQL: Production-Ready Container Setup",
    excerpt:
      "The definitive guide to running PostgreSQL in Docker for production — data persistence, connection pooling, backups, and health checks in a containerized environment.",
    category: "Docker",
    tags: ["Docker", "PostgreSQL", "DevOps", "Production"],
    readTime: "12 min read",
    date: "2024-11-18",
    slug: "docker-postgresql-production-setup",
    icon: "Container",
  },
  {
    id: "b5",
    title: "ClickHouse vs PostgreSQL: OLAP vs OLTP Deep Dive",
    excerpt:
      "A comprehensive comparison of ClickHouse and PostgreSQL for analytics workloads — query benchmarks, storage engines, and when to use each database.",
    category: "ClickHouse",
    tags: ["ClickHouse", "PostgreSQL", "Analytics", "OLAP"],
    readTime: "16 min read",
    date: "2024-11-05",
    slug: "clickhouse-vs-postgresql-olap-oltp",
    icon: "BarChart",
  },
  {
    id: "b6",
    title: "MySQL InnoDB Tuning: 10 Settings That Matter Most",
    excerpt:
      "Deep dive into the 10 most impactful MySQL InnoDB configuration settings for production performance — buffer pool, log files, flush methods, and more.",
    category: "MySQL",
    tags: ["MySQL", "InnoDB", "Performance", "Tuning"],
    readTime: "10 min read",
    date: "2024-10-22",
    slug: "mysql-innodb-tuning-settings",
    icon: "Settings",
  },
  {
    id: "b7",
    title: "Building a WhatsApp AI Bot with n8n and GPT-4",
    excerpt:
      "Complete tutorial for building a WhatsApp Business AI chatbot using n8n, the WhatsApp Business API, and GPT-4 for natural language responses.",
    category: "AI Automation",
    tags: ["WhatsApp", "n8n", "GPT-4", "Chatbot"],
    readTime: "22 min read",
    date: "2024-10-10",
    slug: "whatsapp-ai-bot-n8n-gpt4",
    icon: "MessageSquare",
  },
  {
    id: "b8",
    title: "Redis Cluster vs Redis Sentinel: Which Should You Use?",
    excerpt:
      "A practical comparison of Redis Cluster and Redis Sentinel for high availability — architecture differences, use cases, trade-offs, and setup guidelines.",
    category: "Redis",
    tags: ["Redis", "HA", "Cluster", "Sentinel"],
    readTime: "11 min read",
    date: "2024-09-28",
    slug: "redis-cluster-vs-sentinel",
    icon: "Zap",
  },
];

export const blogCategories = [
  "All",
  "PostgreSQL",
  "MongoDB",
  "MySQL",
  "Redis",
  "ClickHouse",
  "AI Automation",
  "Docker",
];
