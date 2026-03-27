"use client";
import { siteConfig } from "@/data/site";

export default function TechStackSection() {
  return (
    <section className="py-20 border-t border-border bg-card/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-muted-foreground text-sm uppercase tracking-widest font-semibold mb-2">
            Technologies We Master
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
            Expert Across Every Major Database & Tool
          </h2>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
          {siteConfig.techStack.map((tech) => (
            <div
              key={tech.name}
              className="group flex flex-col items-center gap-2 p-4 rounded-xl border border-border hover:border-current transition-all duration-200 cursor-default"
              style={{
                ["--hover-color" as string]: tech.color,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor =
                  tech.color + "55";
                (e.currentTarget as HTMLDivElement).style.backgroundColor =
                  tech.color + "0a";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "";
                (e.currentTarget as HTMLDivElement).style.backgroundColor = "";
              }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center text-xs font-bold text-white"
                style={{ backgroundColor: tech.color + "22" }}
              >
                <span style={{ color: tech.color }} className="text-[10px] font-bold leading-tight text-center">
                  {tech.name.substring(0, 2).toUpperCase()}
                </span>
              </div>
              <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors text-center">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
