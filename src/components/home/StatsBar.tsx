import { siteConfig } from "@/data/site";

export default function StatsBar() {
  return (
    <section className="border-y border-border bg-card/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                className="text-2xl sm:text-3xl font-extrabold mb-1"
                style={{ color: "#30D5C8" }}
              >
                {stat.value}
              </div>
              <div className="text-[13px] text-muted-foreground font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
