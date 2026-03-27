import { ClipboardList, Send, PhoneCall } from "lucide-react";
import Link from "next/link";

const steps = [
  {
    icon: ClipboardList,
    title: "Choose Your Course",
    description:
      "Select between our PostgreSQL DBA or MySQL DBA program. Both run from beginner to advanced — pick based on your current role or career goal.",
    cta: "View Courses",
    ctaHref: "/courses",
    variant: "outline",
  },
  {
    icon: Send,
    title: "Enroll & Get Scheduled",
    description:
      "Fill out our simple enrollment form or WhatsApp us directly. We'll confirm your batch, share pre-study material, and set up your lab environment.",
    cta: "Enroll Now",
    ctaHref: "/contact",
    variant: "solid",
  },
  {
    icon: PhoneCall,
    title: "Learn & Get Certified",
    description:
      "Attend live sessions with hands-on labs. Complete the course and attend weekend certification prep classes to clear industry exams with confidence.",
    cta: "Contact Us",
    ctaHref: "/contact",
    variant: "outline",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-14 px-4 sm:px-6 lg:px-8 border-t border-border">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
            How to Get Started
          </h2>
          <p className="text-muted-foreground text-[14px]">
            Three simple steps to begin your DBA career with Sahasra Technologies.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <div
              key={step.title}
              className="rounded-2xl border p-6 text-center flex flex-col items-center gap-4 transition-all duration-300 hover:shadow-lg"
              style={{
                backgroundColor: "var(--card)",
                borderColor: "rgba(255,255,255,0.07)",
              }}
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center"
                style={{ backgroundColor: "rgba(48,213,200,0.12)" }}
              >
                <step.icon size={22} style={{ color: "#30D5C8" }} />
              </div>

              <div>
                <span
                  className="text-[10px] font-bold tracking-widest mb-1.5 block"
                  style={{ color: "rgba(48,213,200,0.7)" }}
                >
                  STEP {i + 1}
                </span>
                <h3 className="text-lg font-semibold text-foreground mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-[13px] leading-relaxed">{step.description}</p>
              </div>

              <Link
                href={step.ctaHref}
                className="mt-2 px-5 py-2 rounded-lg text-[13px] font-semibold transition-all"
                style={
                  step.variant === "solid"
                    ? { backgroundColor: "#30D5C8", color: "#0a0a0a" }
                    : {
                        border: "1.5px solid rgba(48,213,200,0.4)",
                        color: "#30D5C8",
                        backgroundColor: "transparent",
                      }
                }
              >
                {step.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
