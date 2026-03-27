"use client";
import Link from "next/link";
import {
  Database,
  Server,
  Zap,
  Bot,
  Cloud,
  Code,
  BarChart2,
  HardDrive,
  ArrowRight,
} from "lucide-react";
import { services } from "@/data/services";

const iconMap: Record<string, React.ElementType> = {
  Database,
  Server,
  Zap,
  Bot,
  Cloud,
  Code,
  BarChart: BarChart2,
  CircleStack: HardDrive,
};

const categoryColors: Record<string, string> = {
  database: "#30D5C8",
  ai: "#a78bfa",
  cloud: "#60a5fa",
  development: "#34d399",
};

export default function ServicesSection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-4"
            style={{
              backgroundColor: "rgba(48,213,200,0.1)",
              border: "1px solid rgba(48,213,200,0.25)",
              color: "#30D5C8",
            }}
          >
            <Database size={12} />
            Our Services
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
            End-to-End Database & AI Solutions
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base leading-relaxed">
            From MongoDB administration to AI automation — we cover every layer of your
            data and intelligence stack with expert precision.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service) => {
            const Icon = iconMap[service.icon] ?? Database;
            const color = categoryColors[service.category] ?? "#30D5C8";
            return (
              <Link
                key={service.id}
                href={service.href}
                className="group block rounded-xl border p-6 transition-all duration-300 hover:-translate-y-1"
                style={{
                  backgroundColor: "var(--card)",
                  borderColor: "rgba(255,255,255,0.06)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor =
                    `${color}33`;
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                    `0 8px 30px ${color}15`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor =
                    "rgba(255,255,255,0.06)";
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow = "none";
                }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                  style={{ backgroundColor: `${color}18` }}
                >
                  <Icon size={22} style={{ color }} />
                </div>

                <h3 className="font-semibold text-foreground text-[15px] mb-2 group-hover:text-[#30D5C8] transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-[13px] leading-relaxed mb-4 line-clamp-3">
                  {service.description}
                </p>

                <ul className="space-y-1.5 mb-4">
                  {service.features.slice(0, 3).map((f) => (
                    <li key={f} className="flex items-center gap-2 text-[12px] text-muted-foreground">
                      <span
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ backgroundColor: color }}
                      />
                      {f}
                    </li>
                  ))}
                </ul>

                <div
                  className="flex items-center gap-1 text-xs font-semibold transition-all group-hover:gap-2"
                  style={{ color }}
                >
                  Learn more <ArrowRight size={12} />
                </div>
              </Link>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border text-sm font-semibold transition-all duration-200 hover:bg-[rgba(48,213,200,0.08)]"
            style={{ borderColor: "rgba(48,213,200,0.35)", color: "#30D5C8" }}
          >
            View All Services
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
