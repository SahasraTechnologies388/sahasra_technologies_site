"use client";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Database, ShieldCheck, ChevronRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-[500px] flex items-center overflow-hidden pt-28 pb-16">
      {/* Background logo watermark (Landmark) */}
      <div className="absolute right-[-10%] top-[40%] w-[800px] h-[800px] -z-10 opacity-[0.06] pointer-events-none rotate-12 grayscale brightness-50 contrast-125">
        <Image 
          src="/logo.png" 
          alt="" 
          fill 
          className="object-contain" 
        />
      </div>

      {/* Background points/gradient */}
      <div className="absolute inset-0 -z-20">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(48,213,200,0.1) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, rgba(48,213,200,0.3), transparent)" }}
        />
      </div>

      {/* Subtle grid */}
      <div
        className="absolute inset-0 -z-20 opacity-[0.02]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "45px 45px",
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 w-full relative">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-semibold mb-6 shadow-sm"
            style={{
              borderColor: "rgba(48,213,200,0.25)",
              backgroundColor: "rgba(48,213,200,0.06)",
              color: "#30D5C8",
            }}
          >
            <ShieldCheck size={13} />
            Corporate-Level DBA Institute · Hyderabad, India
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground leading-tight mb-5 tracking-tight">
            Become a Certified{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(135deg, #336791, #30D5C8)" }}
            >
              PostgreSQL
            </span>{" "}
            &amp;{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(135deg, #00758F, #30D5C8)" }}
            >
              MySQL
            </span>{" "}
            DBA
          </h1>

          {/* Sub */}
          <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto mb-8 leading-relaxed font-medium">
            Industry-grade training by <strong className="text-foreground italic">The DBA Admin</strong> — 15+ years of production expertise. 
            From scratch to advanced training with real-time labs and weekend exam support.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <Link
              href="/courses"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-bold text-[#0a0a0a] text-[15px] transition-all duration-300 hover:opacity-95 hover:translate-y-[-2px] hover:shadow-[0_8px_30px_rgb(48,213,200,0.15)]"
              style={{ backgroundColor: "#30D5C8" }}
            >
              Explore Courses
              <ArrowRight size={17} />
            </Link>
            <a
              href="https://wa.me/917603901696"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-[15px] border transition-all duration-300 hover:bg-[rgba(48,213,200,0.06)] hover:translate-y-[-2px]"
              style={{ borderColor: "rgba(48,213,200,0.35)", color: "#30D5C8" }}
            >
              WhatsApp Us
              <ChevronRight size={15} />
            </a>
          </div>

          {/* Tech tags */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {[
              { label: "PostgreSQL", color: "#336791" },
              { label: "MySQL", color: "#00758F" },
              { label: "AWS RDS", color: "#FF9900" },
              { label: "Query Tuning", color: "#30D5C8" },
              { label: "HA & DR", color: "#a78bfa" },
            ].map((tag) => (
              <span
                key={tag.label}
                className="px-3.5 py-1 rounded-lg text-[11px] font-bold border transition-all cursor-default uppercase tracking-wider"
                style={{
                  borderColor: `${tag.color}30`,
                  color: tag.color,
                  backgroundColor: `${tag.color}0a`,
                }}
              >
                {tag.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Small floating icons */}
      <div
        className="absolute right-[10%] bottom-[20%] hidden xl:flex w-16 h-16 rounded-3xl items-center justify-center opacity-[0.08]"
        style={{ backgroundColor: "rgba(51,103,145,0.2)", border: "1px solid rgba(51,103,145,0.3)" }}
      >
        <Database size={28} style={{ color: "#336791" }} />
      </div>
      <div
        className="absolute left-[8%] top-[25%] hidden xl:flex w-14 h-14 rounded-2xl items-center justify-center opacity-[0.08]"
        style={{ backgroundColor: "rgba(0,117,143,0.2)", border: "1px solid rgba(0,117,143,0.3)" }}
      >
        <Database size={24} style={{ color: "#00758F" }} />
      </div>
    </section>
  );
}
