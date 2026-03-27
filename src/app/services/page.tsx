import type { Metadata } from "next";
import Link from "next/link";
import {
  Database, Server, Zap, Bot, Cloud, Code, BarChart2, HardDrive, CheckCircle2, ArrowRight,
} from "lucide-react";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Expert database administration and AI automation services — MongoDB, PostgreSQL, MySQL, Redis, Elasticsearch, TiDB, ClickHouse, and more.",
};

const iconMap: Record<string, React.ElementType> = {
  Database, Server, Zap, Bot, Cloud, Code, BarChart: BarChart2, CircleStack: HardDrive,
};

const categoryColors: Record<string, string> = {
  database: "#30D5C8",
  ai: "#a78bfa",
  cloud: "#60a5fa",
  development: "#34d399",
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 text-center border-b border-border relative overflow-hidden">
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse 70% 50% at 50% -10%, rgba(48,213,200,0.1) 0%, transparent 70%)",
          }}
        />
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-5"
          style={{ backgroundColor: "rgba(48,213,200,0.1)", border: "1px solid rgba(48,213,200,0.25)", color: "#30D5C8" }}
        >
          <Database size={12} /> Our Services
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground mb-4">
          Expert Database & AI Solutions
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
          From MongoDB administration to AI automation — we cover every layer of your data
          and intelligence stack with expert precision.
        </p>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service) => {
              const Icon = iconMap[service.icon] ?? Database;
              const color = categoryColors[service.category] ?? "#30D5C8";
              return (
                <div
                  key={service.id}
                  id={service.id}
                  className="rounded-2xl border p-8 transition-all duration-300"
                  style={{ backgroundColor: "var(--card)", borderColor: "rgba(255,255,255,0.06)" }}
                >
                  <div className="flex items-start gap-5">
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${color}18` }}
                    >
                      <Icon size={26} style={{ color }} />
                    </div>
                    <div className="flex-1">
                      <span
                        className="text-xs font-bold px-2.5 py-1 rounded-full mb-2 inline-block capitalize"
                        style={{ backgroundColor: `${color}15`, color }}
                      >
                        {service.category.replace("-", " ")}
                      </span>
                      <h2 className="text-xl font-bold text-foreground mb-2">{service.title}</h2>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                        {service.description}
                      </p>
                      <ul className="grid grid-cols-2 gap-2">
                        {service.features.map((f) => (
                          <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <CheckCircle2 size={14} style={{ color, flexShrink: 0 }} />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-border text-center">
        <h2 className="text-2xl font-bold text-foreground mb-3">Ready to Get Started?</h2>
        <p className="text-muted-foreground mb-6">Contact us and we&apos;ll respond within 24 hours.</p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-bold text-[#0a0a0a]"
          style={{ backgroundColor: "#30D5C8" }}
        >
          Start Your Project <ArrowRight size={18} />
        </Link>
      </section>
    </div>
  );
}
