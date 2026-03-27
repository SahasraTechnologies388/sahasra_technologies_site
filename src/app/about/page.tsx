import type { Metadata } from "next";
import Link from "next/link";
import { Info, Target, Shield, Heart, Award, ArrowRight, Github, Linkedin, Youtube, Send } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about TheDBAdmin — our mission, vision, and the expert team behind the world's most trusted database administration and AI automation services.",
};

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description: "To empower businesses by building robust, high-performance data architectures and intelligent automation that simplifies complex workflows.",
  },
  {
    icon: Shield,
    title: "Data Integrity",
    description: "We prioritize security and reliability above all else. Your data is your most valuable asset, and we treat it with the absolute highest level of care.",
  },
  {
    icon: Heart,
    title: "Client-Centric",
    description: "We don't just provide services; we build partnerships. Your success is our primary metric for performance and satisfaction.",
  },
  {
    icon: Award,
    title: "Expertise First",
    description: "We are practitioners first. Every solution we recommend is based on years of production experience managing multi-node clusters and complex deployments.",
  },
];

export default function AboutPage() {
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
          <Info size={12} /> About TheDBAdmin
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground mb-4">
          The Experts Behind Your Data
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
          TheDBAdmin was founded on the principle that high-level database expertise should be accessible to enterprises of all sizes.
        </p>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-extrabold text-foreground mb-6">Our Journey</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
               <p>
                 Sahasra Technologies is led by <strong>The DBA Admin</strong>, a seasoned Database Expert with over <strong>16 years of industry experience</strong> in managing complex database environments and over <strong>10 years of experience in teaching</strong>.
               </p>
               <p>
                 Under his visionary leadership, we have successfully trained more than <strong>1500+ students overseas</strong>, empowering them with the deep technical knowledge required to excel in PostgreSQL and MySQL administration.
               </p>
               <p>
                 Our focus has always been on &quot;Scratch to Advanced&quot; learning, ensuring that every student—regardless of their starting point—graduates with the confidence to manage production-grade database clusters for global enterprises.
               </p>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden border border-[#30D5C8]/20 bg-[#30D5C8]/5 flex items-center justify-center p-12">
               <div className="text-center">
                  <div className="text-7xl font-black text-[#30D5C8] mb-2">1500+</div>
                  <div className="text-xl font-bold text-foreground">Students Trained Overseas</div>
                  <div className="mt-8 flex justify-center gap-4">
                     <div className="text-sm font-semibold px-4 py-2 rounded-lg bg-[#30D5C8]/10 text-[#30D5C8] border border-[#30D5C8]/20">
                        16+ Years Industry Experience
                     </div>
                  </div>
               </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#30D5C8]/10 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-[#30D5C8]/5 rounded-full blur-3xl"></div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/20 border-y border-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-foreground">Core Values</h2>
            <p className="text-muted-foreground mt-4">The principles that guide every project we undertake.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div key={value.title} className="p-8 rounded-2xl border border-border bg-card">
                 <div className="w-12 h-12 rounded-xl bg-[#30D5C8]/10 flex items-center justify-center mb-6">
                    <value.icon size={26} className="text-[#30D5C8]" />
                 </div>
                 <h3 className="text-xl font-bold text-foreground mb-3">{value.title}</h3>
                 <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-extrabold text-foreground mb-6">Ready to work with the experts?</h2>
        <p className="text-muted-foreground mb-10 max-w-xl mx-auto">
          Let&apos;s discuss how we can optimize your database performance or automate your business workflows with AI.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
           <Link href="/contact" className="btn-teal">Contact Us Now</Link>
           <Link href="/services" className="btn-teal-outline">View Our Services</Link>
        </div>
      </section>
    </div>
  );
}
