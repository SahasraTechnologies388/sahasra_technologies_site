import type { Metadata } from "next";
import Link from "next/link";
import { Database, Zap, Settings, GitBranch, ArrowRight, CheckCircle2, Wrench } from "lucide-react";
import { tools } from "@/data/site";

export const metadata: Metadata = {
  title: "Free Tools",
  description: "Free technical tools for developers and DBAs — Mock Data Generator, MySQL Query Optimizer, PostgreSQL Tuner, and more.",
};

const iconMap: Record<string, React.ElementType> = {
  Database,
  Zap,
  Settings,
  GitBranch,
};

export default function ToolsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 text-center border-b border-border relative overflow-hidden">
        <div
          className="absolute inset-0 -z-10"
          style={{
            background: "radial-gradient(ellipse 70% 50% at 50% -10%, rgba(48,213,200,0.1) 0%, transparent 70%)",
          }}
        />
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-5"
          style={{ backgroundColor: "rgba(48,213,200,0.1)", border: "1px solid rgba(48,213,200,0.25)", color: "#30D5C8" }}
        >
          <Wrench size={12} /> Developer Tools
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground mb-4">
          Free Technical Utilities
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
          Open-source tools designed to help database administrators and developers optimize their workflows.
        </p>
      </section>

      {/* Tools Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {tools.map((tool) => {
              const Icon = iconMap[tool.icon] ?? Database;
              return (
                <div
                  key={tool.id}
                  className="rounded-2xl border p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group"
                  style={{ backgroundColor: "var(--card)", borderColor: "rgba(255,255,255,0.06)" }}
                >
                  <div className="flex items-start gap-6">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: "rgba(48,213,200,0.12)" }}
                    >
                      <Icon size={32} style={{ color: "#30D5C8" }} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h2 className="text-2xl font-bold text-foreground group-hover:text-[#30D5C8] transition-colors">{tool.title}</h2>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider" style={{ backgroundColor: "rgba(48,213,200,0.2)", color: "#30D5C8" }}>
                          {tool.badge}
                        </span>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                        {tool.description}
                      </p>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-8">
                        {tool.features.map((feature) => (
                          <div key={feature} className="flex items-center gap-2 text-xs text-muted-foreground">
                            <CheckCircle2 size={14} style={{ color: "#30D5C8" }} />
                            {feature}
                          </div>
                        ))}
                      </div>

                      <Link
                        href={tool.href}
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg font-bold text-[#0a0a0a] text-sm transition-all"
                        style={{ backgroundColor: "#30D5C8" }}
                      >
                        Open Tool
                        <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Suggestion Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/20 border-y border-border text-center">
        <h2 className="text-2xl font-bold text-foreground mb-4">Have a tool idea?</h2>
        <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
          We are constantly building new utilities. If there is a specific database or automation tool you would like to see, let us know.
        </p>
        <Link
          href="/contact"
          className="btn-teal-outline"
        >
          Suggest a Tool
        </Link>
      </section>
    </div>
  );
}
