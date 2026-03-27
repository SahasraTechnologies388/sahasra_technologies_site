export interface CourseModule {
  title: string;
  topics: string[];
}

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  instructor: string;
  phone: string;
  description: string;
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "Expert";
  modules: CourseModule[];
  price: string;
  badge?: string;
  href: string;
  icon: string;
  color: string;
  startDate?: string;
}

export const courses: Course[] = [
  {
    id: "postgresql-masterclass",
    title: "PostgreSQL DBA Training",
    subtitle: "Scratch to Advanced",
    instructor: "Ram",
    phone: "+91 7603901696 (WhatsApp only)",
    description:
      "Industry-grade PostgreSQL DBA training covering architecture, installation, backup, replication, high availability, performance tuning, AWS RDS, and real-time production scenarios.",
    duration: "60+ hours",
    level: "Expert",
    icon: "Server",
    color: "#336791",
    badge: "Most Popular",
    startDate: "17/03/2025",
    price: "Enroll Now",
    href: "/contact",
    modules: [
      {
        title: "Foundations",
        topics: [
          "PostgreSQL History",
          "Why PostgreSQL over other databases",
          "PostgreSQL Introduction",
          "PostgreSQL Complete Architecture",
          "Linux Setup and Basics",
        ],
      },
      {
        title: "Installation & Setup",
        topics: [
          "PostgreSQL Source Code Installation",
          "PostgreSQL Yum Installation",
          "PostgreSQL Major and Minor version upgrade",
          "PostgreSQL Patching",
          "Environment Variables Setup",
          "PostgreSQL Services Auto startup",
        ],
      },
      {
        title: "Database Objects & Access",
        topics: [
          "PostgreSQL Object Flow",
          "PostgreSQL Object Management and database connectivity",
          "PostgreSQL Audit Logging and Housekeeping",
          "Host Based Authentication (pg_hba.conf)",
          "PostgreSQL User Access Management",
          "PostgreSQL Metadata Tables",
          "PostgreSQL Physical Structure",
          "Table-space Management",
        ],
      },
      {
        title: "Backup & Recovery (20–25 Scenarios)",
        topics: [
          "Data Export and Import (file-level)",
          "Logical Backup: pg_dump, pg_dumpall",
          "Restore: pg_restore, psql",
          "Physical Backup: pg_basebackup, pg_combinebackup",
          "Point-in-Time Recovery (PITR)",
          "Incremental Backup setup (PostgreSQL 17)",
        ],
      },
      {
        title: "Database Maintenance",
        topics: [
          "ANALYZE",
          "VACUUM / VACUUM FULL",
          "REINDEX",
          "Schedule Maintenance Activities",
        ],
      },
      {
        title: "Replication & High Availability",
        topics: [
          "Asynchronous Replication",
          "Synchronous Replication",
          "Warm Standby Replication",
          "Streaming Replication (1:1, Multi-standby, Cascading)",
          "Failover, Promotion & Switchover",
          "Auto Failover Extension (Failover, Switchover, Node Rejoining)",
          "3-Node Database Cluster setup",
          "High Availability & Disaster Recovery",
        ],
      },
      {
        title: "Tools",
        topics: [
          "pgBadger – Log Analyzer Tool",
          "pgBouncer – Connection Pooling / Reserved Connections",
          "pgAdmin – Graphical Interface",
          "pgBench – Load Testing & Capacity Planning",
        ],
      },
      {
        title: "Extensions",
        topics: [
          "pg_stat_statements – Query execution statistics",
          "pg_passwd – Complex password enforcement",
          "dblink – Cross-database connectivity",
          "pg_buffercache – Cache vs Disk analysis",
          "pg_hypopg – Hypothetical index explain plans",
          "pg_autoexplain – Auto-log explain plans",
        ],
      },
      {
        title: "Monitoring & Alerting",
        topics: [
          "OS Level Monitoring (CPU, Memory, Load, Disk, Cache)",
          "DB Level Monitoring (sessions, long-running, idle, blocking, temp files)",
          "Alerting with Nagios Monitoring Tool",
          "AWS CloudWatch Monitoring",
          "pg_activity – Runtime Database Monitor",
        ],
      },
      {
        title: "Performance Tuning",
        topics: [
          "Tuning database-level parameters",
          "Query-level tuning",
          "Optimize database for bulk loading",
          "Default parameters for tuning",
          "Mount points designing",
        ],
      },
      {
        title: "Migration & Cloud",
        topics: [
          "Oracle to PostgreSQL Migration (On-Prem)",
          "Oracle to EDB PostgreSQL",
          "Oracle to AWS RDS",
          "Ora2pg Demo Video",
          "AWS RDS PostgreSQL: Create, Upgrade, Backup & PITR",
          "RDS Connect, Monitor, Parameter Groups, Security Groups",
        ],
      },
      {
        title: "Advanced SQL & Internals",
        topics: [
          "Joins: Inner, Left Outer, Right Outer, Product",
          "Row Level Security: Data Masking, Policy Creation",
          "Partitioning: Range, List, Hash",
          "Partitioned Table Backup & Maintenance",
          "Convert Non-Partitioned to Partitioned Table",
          "Inheritance: Parent and Child Table concept",
          "Constraints: PRIMARY KEY, FOREIGN KEY, CHECK, UNIQUE, NOT NULL",
          "MVCC (Multi-Version Concurrency Control)",
          "ACID Properties",
          "Isolation Levels: Read Committed, Repeatable Read, Serialisable, Read Uncommitted",
        ],
      },
    ],
  },
  {
    id: "mysql-masterclass",
    title: "MySQL DBA Training",
    subtitle: "Scratch to Advanced",
    instructor: "Ram",
    phone: "+91 7603901696 (WhatsApp only)",
    description:
      "Complete MySQL DBA training from basics to production-grade administration — covering architecture, replication, Group Replication, ProxySQL, performance tuning, AWS RDS MySQL, and real-world DBA scenarios.",
    duration: "50+ hours",
    level: "Expert",
    icon: "Database",
    color: "#00758F",
    badge: "Trending",
    price: "Enroll Now",
    href: "/contact",
    modules: [
      {
        title: "Foundations",
        topics: [
          "MySQL History and Evolution",
          "Why MySQL over other databases",
          "MySQL Introduction & Use Cases",
          "MySQL Complete Architecture",
          "Linux Setup and Basics",
        ],
      },
      {
        title: "Installation & Setup",
        topics: [
          "MySQL RPM / YUM Installation",
          "MySQL Source Code Installation",
          "MySQL Binary Installation",
          "Major & Minor Version Upgrades",
          "MySQL Patching",
          "Environment Variables Setup",
          "MySQL Services Auto startup (systemd)",
        ],
      },
      {
        title: "Database Objects & Access",
        topics: [
          "MySQL Object Flow",
          "Database & Table Management",
          "MySQL Audit Logging (General & Slow Query Log)",
          "MySQL User Access Management (GRANT / REVOKE)",
          "mysql.user & Information Schema",
          "MySQL Physical Structure (data directory, ibdata, redo logs)",
          "InnoDB Tablespace Management",
          "Character Set & Collation",
        ],
      },
      {
        title: "Storage Engines",
        topics: [
          "InnoDB Architecture (deep-dive)",
          "InnoDB Buffer Pool Tuning",
          "MyISAM vs InnoDB",
          "MEMORY, CSV, ARCHIVE engines",
          "Choosing the right storage engine",
        ],
      },
      {
        title: "Backup & Recovery (20–25 Scenarios)",
        topics: [
          "mysqldump – Logical Backup & Restore",
          "mysqlpump – Parallel Logical Backup",
          "MySQL Shell Dump (instance/schema/table)",
          "XtraBackup – Full Physical Backup",
          "XtraBackup – Incremental Backup & Restore",
          "Binary Log Backup",
          "Point-in-Time Recovery (PITR with binlog)",
          "Clone Plugin for Online Backup",
        ],
      },
      {
        title: "Database Maintenance",
        topics: [
          "ANALYZE TABLE",
          "OPTIMIZE TABLE",
          "CHECK / REPAIR TABLE",
          "FLUSH commands",
          "Schedule Maintenance with MySQL Events",
          "Purging Binary Logs",
        ],
      },
      {
        title: "Replication & High Availability",
        topics: [
          "Asynchronous Replication (Master-Slave)",
          "Semi-Synchronous Replication",
          "GTID-based Replication",
          "Multi-Source Replication",
          "Cascading Replication",
          "Group Replication (Single Primary & Multi Primary)",
          "MySQL InnoDB Cluster",
          "Failover, Switchover & Node Rejoining",
          "MySQL Router for Load Balancing",
          "High Availability & Disaster Recovery",
        ],
      },
      {
        title: "ProxySQL",
        topics: [
          "ProxySQL Architecture & Installation",
          "Read/Write Splitting with ProxySQL",
          "ProxySQL Query Rules & Routing",
          "Connection Pooling with ProxySQL",
          "ProxySQL with Group Replication",
          "ProxySQL Monitoring & Admin Interface",
        ],
      },
      {
        title: "Tools",
        topics: [
          "MySQL Workbench – GUI Administration",
          "pt-query-digest – Slow Query Analysis (Percona Toolkit)",
          "MySQLTuner – Performance Advisor Script",
          "sysbench – Load Testing & Benchmarking",
          "MySQL Shell – Modern CLI & Admin API",
        ],
      },
      {
        title: "Monitoring & Alerting",
        topics: [
          "OS Level Monitoring (CPU, Memory, Load, Disk, Cache)",
          "DB Level Monitoring (threads, locks, slow queries, temp tables)",
          "Performance Schema (deep-dive)",
          "sys Schema Queries",
          "Alerting with Nagios / Percona PMM",
          "AWS CloudWatch for RDS MySQL",
        ],
      },
      {
        title: "Performance Tuning",
        topics: [
          "InnoDB Buffer Pool sizing & tuning",
          "Query Optimization & EXPLAIN Plan",
          "Index Design: B-Tree, Full-Text, Composite",
          "Covering Indexes & Index Hints",
          "Optimize for read-heavy vs write-heavy workloads",
          "InnoDB Redo Log & Doublewrite tuning",
          "Temporary table & sort buffer tuning",
          "Mount point design for MySQL data",
        ],
      },
      {
        title: "Migration & Cloud",
        topics: [
          "Oracle to MySQL Migration (On-Premises)",
          "MySQL to MySQL Migration (different versions)",
          "AWS DMS for heterogeneous migrations",
          "AWS RDS MySQL: Create, Configure, Upgrade",
          "RDS Backup, PITR, & Restore",
          "RDS Parameter Groups & Option Groups",
          "RDS Security Groups & IAM Authentication",
          "RDS Read Replicas & Multi-AZ setup",
          "RDS Monitoring with CloudWatch & Enhanced Monitoring",
        ],
      },
      {
        title: "Advanced SQL & Internals",
        topics: [
          "Joins: INNER, LEFT, RIGHT, CROSS, SELF",
          "Window Functions: ROW_NUMBER, RANK, LEAD, LAG",
          "CTEs (Common Table Expressions)",
          "Stored Procedures, Functions & Triggers",
          "Partitioning: Range, List, Hash, Key",
          "Partitioned Table Backup & Maintenance",
          "Constraints: PRIMARY KEY, FOREIGN KEY, CHECK, UNIQUE, NOT NULL",
          "Transactions & ACID Properties",
          "Isolation Levels: READ COMMITTED, REPEATABLE READ, SERIALIZABLE, READ UNCOMMITTED",
          "Deadlock Analysis & Resolution",
        ],
      },
    ],
  },
];
