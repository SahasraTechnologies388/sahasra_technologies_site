import Link from "next/link";
import { ArrowRight, Rocket } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-14 px-4 sm:px-6 lg:px-8 border-t border-border">
      <div className="max-w-4xl mx-auto text-center">
        <div
          className="rounded-3xl p-12 relative overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, rgba(48,213,200,0.12) 0%, rgba(48,213,200,0.04) 100%)",
            border: "1px solid rgba(48,213,200,0.25)",
          }}
        >
          {/* Background glow */}
          <div
            className="absolute inset-0 -z-10 rounded-3xl"
            style={{
              background:
                "radial-gradient(ellipse 60% 80% at 50% 0%, rgba(48,213,200,0.15) 0%, transparent 70%)",
            }}
          />

          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
            style={{ backgroundColor: "rgba(48,213,200,0.15)" }}
          >
            <Rocket size={30} style={{ color: "#30D5C8" }} />
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
            Ready to Transform Your{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(135deg, #30D5C8, #5de0d6)" }}
            >
              Data Infrastructure?
            </span>
          </h2>

          <p className="text-muted-foreground text-base mb-8 max-w-2xl mx-auto leading-relaxed">
            Join 250+ businesses that trust us for their database administration, 
            AI automation, and cloud infrastructure needs. Start your project today.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-[#0a0a0a] text-base transition-all duration-200 hover:opacity-90"
              style={{ backgroundColor: "#30D5C8" }}
            >
              Start Enrolling
              <ArrowRight size={18} />
            </Link>
            <a
              href="https://wa.me/917603901696"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold text-[#30D5C8] text-base border transition-all duration-200 hover:bg-[rgba(48,213,200,0.08)]"
              style={{ borderColor: "rgba(48,213,200,0.4)" }}
            >
              WhatsApp: +91 7603901696
            </a>
          </div>

          {/* Contact info strip */}
          <div className="flex items-center justify-center gap-6 mt-8 flex-wrap">
            {[
              { label: "📞 +91 9182068449", href: "tel:+919182068449" },
              { label: "📞 +91 7569654864", href: "tel:+917569654864" },
              { label: "💬 WhatsApp: +91 7603901696", href: "https://wa.me/917603901696" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="text-[13px] text-muted-foreground hover:text-foreground transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
