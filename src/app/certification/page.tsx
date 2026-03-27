import CertificationSection from "@/components/home/CertificationSection";
import React from "react";
import { Award } from "lucide-react";

export default function CertificationPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Header */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 text-center border-b border-border relative overflow-hidden bg-card/10">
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
          <Award size={12} /> Official Certification
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground mb-4">
          Professional Certification Assistance
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
          Upgrade your career with globally recognized PostgreSQL and MySQL certifications. 
          We provide the training, mock exams, and resources you need to pass with confidence.
        </p>
      </section>

      {/* Reusing the Certification Section here */}
      <CertificationSection />

      {/* Extra detailed info for a full page */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-foreground mb-8 text-center">Why Choose Our Certification Program?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 rounded-2xl border border-border bg-card/30">
              <h3 className="font-bold text-lg text-foreground mb-3">Targeted Curriculum</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Our curriculum is meticulously mapped to the latest exam objectives for PostgreSQL Associate/Professional 
                and Oracle MySQL Database Administrator certifications.
              </p>
            </div>
            <div className="p-6 rounded-2xl border border-border bg-card/30">
              <h3 className="font-bold text-lg text-foreground mb-3">Mock Exam Drills</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Experience real exam conditions with our extensive library of mock tests, updated every quarter to 
                reflect changes in exam patterns.
              </p>
            </div>
            <div className="p-6 rounded-2xl border border-border bg-card/30">
              <h3 className="font-bold text-lg text-foreground mb-3">Voucher Assistance</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                We guide you through the registration process and help you navigate certification portals for 
                EDB, Oracle, and AWS Database Specialty exams.
              </p>
            </div>
            <div className="p-6 rounded-2xl border border-border bg-card/30">
              <h3 className="font-bold text-lg text-foreground mb-3">Post-Exam Support</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Passed your exam? We help you market your new credential on LinkedIn and to potential recruiters 
                through our placement network.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
