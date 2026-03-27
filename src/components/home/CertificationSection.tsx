import { Award, CalendarCheck, BookOpen, Clock, CheckCircle2, ShieldCheck } from "lucide-react";
import Link from "next/link";

const certPrograms = [
  {
    db: "PostgreSQL",
    color: "#336791",
    bg: "rgba(51,103,145,0.12)",
    border: "rgba(51,103,145,0.3)",
    certName: "PostgreSQL Associate & Professional",
    exams: ["PostgreSQL Professional Certification", "EDB Postgres Associate", "Cloud-specific DB Certs"],
    schedule: "Every Saturday",
    duration: "3 hrs / session",
    highlights: [
      "Mock exam papers with real exam patterns",
      "One-on-one doubt clearing sessions",
      "Study materials & cheat sheets provided",
      "Post-exam result analysis & feedback",
    ],
  },
  {
    db: "MySQL",
    color: "#00758F",
    bg: "rgba(0,117,143,0.12)",
    border: "rgba(0,117,143,0.3)",
    certName: "Oracle MySQL Certification",
    exams: ["MySQL 8.0 Database Administrator", "Oracle Certified Professional", "Cloud DB Specialist"],
    schedule: "Every Sunday",
    duration: "3 hrs / session",
    highlights: [
      "Oracle exam simulation & practice tests",
      "Topic-wise focused revision sessions",
      "Interview preparation for DBA roles",
      "Certificate of completion from Sahasra",
    ],
  },
];

export default function CertificationSection() {
  return (
    <section className="py-14 px-4 sm:px-6 lg:px-8 border-t border-border">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-4"
            style={{
              backgroundColor: "rgba(48,213,200,0.1)",
              border: "1px solid rgba(48,213,200,0.25)",
              color: "#30D5C8",
            }}
          >
            <Award size={12} />
            Certification Programs
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
            Weekend Certification Classes &amp; Exam Assistance
          </h2>
          <p className="text-muted-foreground text-[14px] max-w-2xl mx-auto leading-relaxed">
            Prepare for globally recognized PostgreSQL and MySQL certifications with our weekend-only 
            intensive batches — designed for working professionals and students.
          </p>
        </div>

        {/* Program Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {certPrograms.map((prog) => (
            <div
              key={prog.db}
              className="rounded-2xl border p-7 flex flex-col gap-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              style={{
                backgroundColor: "var(--card)",
                borderColor: prog.border,
                boxShadow: `0 0 0 1px ${prog.border}`,
              }}
            >
              {/* Top */}
              <div className="flex items-start justify-between">
                <div>
                  <span
                    className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full"
                    style={{ backgroundColor: prog.bg, color: prog.color }}
                  >
                    {prog.db}
                  </span>
                  <h3 className="text-lg font-bold text-foreground mt-3 mb-1">{prog.certName}</h3>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <CalendarCheck size={12} style={{ color: prog.color }} />
                      {prog.schedule}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock size={12} style={{ color: prog.color }} />
                      {prog.duration}
                    </span>
                  </div>
                </div>
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: prog.bg }}
                >
                  <ShieldCheck size={22} style={{ color: prog.color }} />
                </div>
              </div>

              {/* Exams covered */}
              <div>
                <p className="text-[11px] uppercase tracking-widest font-semibold text-muted-foreground mb-2 flex items-center gap-1.5">
                  <BookOpen size={11} /> Exams Covered
                </p>
                <div className="flex flex-wrap gap-2">
                  {prog.exams.map((exam) => (
                    <span
                      key={exam}
                      className="text-[11px] font-medium px-2.5 py-1 rounded-lg border"
                      style={{
                        borderColor: prog.border,
                        color: prog.color,
                        backgroundColor: prog.bg,
                      }}
                    >
                      {exam}
                    </span>
                  ))}
                </div>
              </div>

              {/* Highlights */}
              <div className="space-y-2">
                {prog.highlights.map((h) => (
                  <div key={h} className="flex items-start gap-2.5 text-[13px] text-muted-foreground">
                    <CheckCircle2 size={14} className="mt-0.5 flex-shrink-0" style={{ color: prog.color }} />
                    {h}
                  </div>
                ))}
              </div>

              <Link
                href="/contact"
                className="mt-auto w-full py-3 rounded-xl text-sm font-semibold text-center transition-all duration-200 hover:opacity-90"
                style={{ backgroundColor: prog.color, color: "#fff" }}
              >
                Enroll for Weekend Batch →
              </Link>
            </div>
          ))}
        </div>

        {/* Bottom banner */}
        <div
          className="rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{
            background: "linear-gradient(135deg, rgba(48,213,200,0.08) 0%, rgba(48,213,200,0.03) 100%)",
            border: "1px solid rgba(48,213,200,0.2)",
          }}
        >
          <div className="text-center sm:text-left">
            <p className="font-semibold text-foreground text-[15px] mb-1">
              🎓 Get industry-recognised certification support
            </p>
            <p className="text-muted-foreground text-[13px]">
              Batches are limited to 10 students — ensuring personal attention every weekend.
            </p>
          </div>
          <Link
            href="/contact"
            className="flex-shrink-0 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all"
            style={{ backgroundColor: "#30D5C8", color: "#0a0a0a" }}
          >
            Book Your Seat
          </Link>
        </div>
      </div>
    </section>
  );
}
