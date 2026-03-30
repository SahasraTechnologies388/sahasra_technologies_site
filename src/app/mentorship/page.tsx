import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { User, CheckCircle2, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Mentorship",
  description:
    "1-on-1 personalized mentorship for database professionals and developers. Accelerate your career with expert guidance.",
};

const benefitDetails = [
  {
    title: "Personalized Curriculum",
    description: "Experience a custom-tailored learning path precisely engineered to align with your career milestones and technical ambitions. We don't believe in one-size-fits-all.",
    image: "/mentorship_session_1773660238027.png",
  },
  {
    title: "Elite Masterclass Training",
    description: "Access day-to-day live 1-on-1 video sessions with a Senior DBA. Receive comprehensive technical notes and proprietary resources that you won't find in any textbook.",
    image: "/database_projects_1773660289871.png",
  },
  {
    title: "Production-Grade Projects",
    description: "Move beyond theory with hands-on guidance through real-world scenarios. Build a high-authority portfolio by solving complex production database challenges.",
    image: "/postgresql_certification_1773660313565.png",
  },
];

const checklistBenefits = [
  "Personalized Curriculum Tailored to Your Goals",
  "Daily Live Video Sessions & Technical Notes",
  "Expert Real-World Project Guidance",
  "Career Coaching & Salary Negotiation Tips",
  "24/7 Priority Technical Assistance",
  "PostgreSQL Professional Certification Track",
];

interface Plan {
  name: string;
  duration: string;
  sessions: string;
  features: string[];
  cta: string;
  highlight: boolean;
}

const plans: Plan[] = [
  {
    name: "Starter",
    duration: "1 Month",
    sessions: "4 sessions (Daily live)",
    features: [
      "Custom learning roadmap",
      "Daily video support (60 min)",
      "Essential study notes",
      "Email Q&A support",
    ],
    cta: "Get Started",
    highlight: false,
  },
  {
    name: "Professional",
    duration: "3 Months",
    sessions: "12 sessions (Daily live)",
    features: [
      "Everything in Starter",
      "Advanced project guidance",
      "In-depth code reviews",
      "Interview preparation",
      "24/7 chat support",
    ],
    cta: "Most Popular",
    highlight: true,
  },
  {
    name: "Enterprise",
    duration: "6 Months",
    sessions: "Comprehensive",
    features: [
      "Full stack DBA training",
      "Certification assistance",
      "Salary negotiation tips",
      "Unlimited technical support",
      "Post-hiring mentorship",
    ],
    cta: "Go Enterprise",
    highlight: false,
  },
];

export default function MentorshipPage() {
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
          <User size={12} /> 1-on-1 Mentorship
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground mb-4">
          Accelerate Your Career with Expert Guidance
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
          Personalized 1-on-1 mentorship led by industry professionals. Transform from a developer to a high-demand Database Specialist.
        </p>
      </section>

      {/* Featured Benefits with Images */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="max-w-7xl mx-auto space-y-32">
          {benefitDetails.map((benefit, index) => (
            <div 
              key={benefit.title} 
              className={`flex flex-col lg:items-center gap-12 lg:gap-20 ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}
            >
              <div className="flex-1">
                <div 
                  className="inline-flex items-center justify-center w-12 h-12 rounded-xl mb-6 font-bold text-lg"
                  style={{ backgroundColor: "rgba(48,213,200,0.12)", color: "#30D5C8" }}
                >
                  0{index + 1}
                </div>
                <h2 className="text-3xl sm:text-4xl font-black text-foreground mb-6 leading-tight">
                  {benefit.title}
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed max-w-xl">
                  {benefit.description}
                </p>
              </div>
              <div className="flex-1 relative group">
                <div 
                  className="absolute -inset-4 bg-[#30D5C8]/10 rounded-[2rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />
                <div className="relative rounded-[2rem] overflow-hidden border border-[#30D5C8]/20 bg-card shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]">
                  <Image 
                    src={benefit.image} 
                    alt={benefit.title} 
                    width={800}
                    height={500}
                    className="w-full h-auto object-cover aspect-[16/10]"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Checklist Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-card/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-extrabold text-foreground mb-12">Program Highlights</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            {checklistBenefits.map((b) => (
              <div 
                key={b} 
                className="flex items-center gap-4 p-5 rounded-2xl border border-border bg-background transition-all hover:border-[#30D5C8]/30"
              >
                <div className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(48,213,200,0.15)" }}>
                  <CheckCircle2 size={14} style={{ color: "#30D5C8" }} />
                </div>
                <span className="font-bold text-sm text-foreground">{b}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-extrabold text-foreground text-center mb-12">
            Mentorship Plans
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className="rounded-2xl border p-7 flex flex-col transition-all duration-300 hover:-translate-y-1"
                style={{
                  backgroundColor: plan.highlight ? "rgba(48,213,200,0.06)" : "var(--card)",
                  borderColor: plan.highlight ? "rgba(48,213,200,0.4)" : "rgba(255,255,255,0.07)",
                  boxShadow: plan.highlight ? "0 0 40px rgba(48,213,200,0.1)" : "none",
                }}
              >
                {plan.highlight && (
                  <div
                    className="text-xs font-bold px-3 py-1 rounded-full self-start mb-4"
                    style={{ backgroundColor: "#30D5C8", color: "#0a0a0a" }}
                  >
                    Most Popular
                  </div>
                )}
                <h3 className="text-xl font-bold text-foreground mb-1">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mb-1">{plan.duration}</p>
                <p className="text-xs text-muted-foreground mb-5">{plan.sessions}</p>

                <ul className="space-y-2.5 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 size={14} style={{ color: "#30D5C8", flexShrink: 0 }} />
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className="w-full py-3 rounded-xl text-sm font-bold text-center transition-all flex items-center justify-center gap-2"
                  style={
                    plan.highlight
                      ? { backgroundColor: "#30D5C8", color: "#0a0a0a" }
                      : { border: "1.5px solid rgba(48,213,200,0.4)", color: "#30D5C8" }
                  }
                >
                  {plan.cta} <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
