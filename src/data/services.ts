export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  category: "database" | "consulting" | "support";
  href: string;
}

export const services: Service[] = [
  {
    id: "postgresql-admin",
    title: "PostgreSQL Administration",
    description:
      "Comprehensive administration services for PostgreSQL environments. We handle everything from installation and basic configuration to high-level performance tuning and HA clustering.",
    icon: "Server",
    category: "database",
    href: "/services#postgresql",
    features: [
      "Enterprise Installation & Setup",
      "High Availability (Patroni/Repmgr)",
      "Performance Tuning & Optimization",
      "Backup & Disaster Recovery",
      "Security Audits & Hardening",
      "Monitoring & Alerting",
    ],
  },
  {
    id: "mysql-admin",
    title: "MySQL Administration",
    description:
      "Expert-level MySQL administration. We ensure your MySQL databases are fast, reliable, and secure through proactive management and advanced optimization techniques.",
    icon: "Database",
    category: "database",
    href: "/services#mysql",
    features: [
      "Full Replication (Master/Slave, Group)",
      "InnoDB Storage Engine Tuning",
      "ProxySQL Implementation",
      "Query Performance Analysis",
      "Security Best Practices",
      "Migration & Version Upgrades",
    ],
  },
  {
    id: "db-consulting",
    title: "Architectural Consulting",
    description:
      "Need a scalable data strategy? We provide architectural guidance for high-growth applications using PostgreSQL and MySQL.",
    icon: "Bot",
    category: "consulting",
    href: "/services#consulting",
    features: [
      "Scalability Planning",
      "Cloud Migration Strategy",
      "Database Schema Design",
      "Cost Optimization",
    ],
  },
];

export const serviceCategories = [
  { id: "all", label: "All Services" },
  { id: "database", label: "Managed Databases" },
  { id: "consulting", label: "Consulting" },
];
