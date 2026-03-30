import { CheckCircle2, Award, Briefcase, Users, Layout, Database } from "lucide-react";

const features = [
  {
    title: "Real-World Scenarios",
    description: "Every module is backed by 20–25 production-grade scenarios, moving beyond theory into actual problem-solving.",
    icon: Layout,
  },
  {
    title: "Comprehensive Resources",
    description: "Gain access to detailed session notes, recorded videos, and migration playbooks for future reference.",
    icon: Database,
  },
  {
    title: "Cloud-Ready Focus",
    description: "Deep dive into AWS RDS and cloud fundamentals to prepare you for modern database environments.",
    icon: CheckCircle2,
  },
  {
    title: "Certification Support",
    description: "Weekend workshops dedicated to certification questions and preparation for industry-standard exams.",
    icon: Award,
  },
  {
    title: "Corporate Mentorship",
    description: "Trained by Ram, a DBA professional with 15+ years of experience in production database management.",
    icon: Briefcase,
  },
  {
    title: "Global Reach",
    description: "Over 1700 students trained worldwide, including a significant network from overseas countries.",
    icon: Users,
  },
];

export default function AboutInstitute() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#30D5C8] opacity-[0.03] blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#336791] opacity-[0.03] blur-[120px] rounded-full -z-10" />

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <span className="text-[#30D5C8] font-bold text-sm tracking-widest uppercase mb-4 block">
              About Sahasra Technologies
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-6 leading-tight">
              A Premier Global Hub for <br />
              <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(135deg, #30D5C8, #336791)" }}>
                Database Administration Mastery
              </span>
            </h2>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              Sahasra Technologies (ST) is more than just a training center; it is a corporate mentoring platform 
              built on 15+ years of production-grade DBA expertise. We specialize in transforming freshers and 
              professionals into industry-ready PostgreSQL and MySQL experts through rigorous, real-time lab scenarios.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="mt-1 w-5 h-5 rounded-full flex items-center justify-center bg-[#30D5C8]/10 text-[#30D5C8]">
                  <CheckCircle2 size={14} />
                </div>
                <p className="text-foreground font-medium">Industry-vetted curriculum with 100% lab focus.</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 w-5 h-5 rounded-full flex items-center justify-center bg-[#30D5C8]/10 text-[#30D5C8]">
                  <CheckCircle2 size={14} />
                </div>
                <p className="text-foreground font-medium">Extensive mentorship from real-time production experts.</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden border border-border bg-card/50 p-8 flex flex-col justify-center relative">
              {/* Glassmorphism card effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#30D5C8]/5 to-transparent pointer-events-none" />
              
              <div className="space-y-8 relative z-10">
                <div className="flex items-center gap-6">
                  <div className="text-5xl font-black text-[#30D5C8]">1700+</div>
                  <div className="text-muted-foreground font-semibold uppercase tracking-wider text-sm leading-tight">
                    Professionals <br /> Trained Globally
                  </div>
                </div>
                <div className="h-px bg-border w-full" />
                <div className="flex items-center gap-6">
                  <div className="text-5xl font-black text-[#336791]">15+</div>
                  <div className="text-muted-foreground font-semibold uppercase tracking-wider text-sm leading-tight">
                    Years of <br /> Hands-on Expertise
                  </div>
                </div>
                <div className="h-px bg-border w-full" />
                <div className="flex items-center gap-6">
                  <div className="text-5xl font-black text-foreground">25+</div>
                  <div className="text-muted-foreground font-semibold uppercase tracking-wider text-sm leading-tight">
                    Real-time <br /> Production Scenarios
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features / Why Choose Us Grid */}
        <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-foreground">Why Sahasra Technologies is Your Best Choice</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <div 
              key={i} 
              className="p-8 rounded-2xl border border-border bg-card/40 transition-all duration-300 hover:border-[#30D5C8]/30 hover:bg-card/60 group"
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-[#30D5C8]/10 text-[#30D5C8] mb-6 group-hover:scale-110 transition-transform">
                <feature.icon size={24} />
              </div>
              <h4 className="text-xl font-bold text-foreground mb-3">{feature.title}</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
