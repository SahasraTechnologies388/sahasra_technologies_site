export const siteConfig = {
  name: "Sahasra Technologies",
  tagline: "Empowering the Next Generation of Database Experts",
  description:
    "Sahasra Technologies is a premier institute specializing in expert-led training and consulting for PostgreSQL and MySQL administration, taking you from scratch to advanced mastery.",
  url: "https://www.sahasraittech.com",
  logo: "ST",

  stats: [
    { value: "1500+", label: "Overseas Students Trained" },
    { value: "16+ Yrs", label: "Industry Experience" },
    { value: "170+", label: "Verified Justdial Reviews" },
    { value: "100%", label: "Real-time Lab Focus" },
  ],

  techStack: [
    { name: "PostgreSQL", color: "#336791" }, 
    { name: "MySQL", color: "#00758F" },
    { name: "Database Design", color: "#FF9900" },
    { name: "Optimization", color: "#30D5C8" },
    { name: "High Availability", color: "#E23E39" },
    { name: "Cloud DB", color: "#2496ED" },
  ],

  contact: {
    email: "ram.wissen@gmail.com",
    whatsapp: "https://wa.me/917603901696",
    phone1: "+91 9182068449",
    phone2: "+91 7569654864",
    whatsappDisplay: "+91 7603901696 (WhatsApp only)",
    location: "Mithrivanam, Ameerpet, Hyderabad",
  },

  social: {
    youtube: "https://www.youtube.com/@postgresqldbatrainingbyram2346",
    linkedin: "https://linkedin.com/company/sahasratechnologies",
    github: "https://github.com/sahasratechnologies",
    telegram: "https://t.me/sahasratech",
  },

  nav: [
    { label: "Home", href: "/" },
    { label: "Courses", href: "/courses" },
    { label: "Certification", href: "/certification" },
    { label: "Student Reviews", href: "/reviews" },
    { label: "Contact Us", href: "/contact" },
  ],
};

export const tools = [
  {
    id: "postgres-tuner",
    title: "PostgreSQL Config Tuner",
    description:
      "Expert suggestions for your postgresql.conf based on your hardware specifications.",
    icon: "Settings",
    badge: "Free",
    features: ["Memory tuning", "Connection optimization", "WAL management"],
    href: "/tools/postgres-tuner",
  },
  {
    id: "mysql-optimizer",
    title: "MySQL Query Tuner",
    description:
      "Optimize your slow MySQL queries with expert indexing and schema recommendations.",
    icon: "Zap",
    badge: "Free",
    features: ["Explain analysis", "Index hints", "Query rewriting"],
    href: "/tools/mysql-optimizer",
  },
];
