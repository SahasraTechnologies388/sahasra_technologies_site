"use client";

import { useEffect, useRef } from "react";
import { X, CheckCircle2, Clock, User, Phone, BookOpen, ChevronRight } from "lucide-react";
import Link from "next/link";
import type { Course } from "@/data/courses";

// PostgreSQL elephant SVG
function PGLogo({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="25" cy="25" rx="25" ry="25" fill="#336791" />
      <text x="50%" y="55%" dominantBaseline="middle" textAnchor="middle" fill="white" fontSize="16" fontWeight="bold" fontFamily="Georgia, serif">PG</text>
    </svg>
  );
}

// MySQL dolphin SVG
function MySQLLogo({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="25" cy="25" rx="25" ry="25" fill="#00758F" />
      <text x="50%" y="55%" dominantBaseline="middle" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold" fontFamily="Georgia, serif">MY</text>
    </svg>
  );
}

interface CourseCurriculumModalProps {
  course: Course;
  onClose: () => void;
}

export default function CourseCurriculumModal({ course, onClose }: CourseCurriculumModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  // Close on overlay click
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) onClose();
  };

  const isPostgres = course.id === "postgresql-masterclass";
  const accentColor = course.color;

  const totalTopics = course.modules.reduce((acc, m) => acc + m.topics.length, 0);

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(0,0,0,0.75)", backdropFilter: "blur(6px)" }}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl overflow-hidden"
        style={{
          backgroundColor: "var(--background)",
          border: `1px solid ${accentColor}33`,
          boxShadow: `0 25px 60px rgba(0,0,0,0.5), 0 0 0 1px ${accentColor}22`,
        }}
      >
        {/* Header */}
        <div
          className="flex items-start justify-between p-6 border-b flex-shrink-0"
          style={{
            borderColor: `${accentColor}22`,
            background: `linear-gradient(135deg, ${accentColor}12 0%, ${accentColor}04 100%)`,
          }}
        >
          <div className="flex items-center gap-4 min-w-0">
            <div className="flex-shrink-0">
              {isPostgres ? <PGLogo size={44} /> : <MySQLLogo size={44} />}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <span
                  className="text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full"
                  style={{ backgroundColor: `${accentColor}20`, color: accentColor }}
                >
                  {course.badge}
                </span>
                <span className="text-[11px] text-muted-foreground font-medium flex items-center gap-1">
                  <Clock size={11} /> {course.duration}
                </span>
                <span className="text-[11px] text-muted-foreground font-medium">
                  · {totalTopics} Topics · {course.modules.length} Modules
                </span>
              </div>
              <h2 className="text-xl font-bold text-foreground leading-tight">{course.title}</h2>
              <p className="text-[13px] text-muted-foreground mt-0.5">{course.subtitle}</p>
              <div className="flex items-center gap-4 mt-2 flex-wrap">
                <span className="flex items-center gap-1.5 text-[12px] text-muted-foreground">
                  <User size={11} style={{ color: accentColor }} />
                  {course.instructor}
                </span>
                <span className="flex items-center gap-1.5 text-[12px] text-muted-foreground">
                  <Phone size={11} style={{ color: accentColor }} />
                  {course.phone}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="flex-shrink-0 ml-4 w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-accent transition-all"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* Description */}
          <p className="text-[13px] text-muted-foreground leading-relaxed border-l-2 pl-4" style={{ borderColor: accentColor }}>
            {course.description}
          </p>

          {/* Modules grid */}
          <div className="space-y-4">
            {course.modules.map((mod, idx) => (
              <div
                key={mod.title}
                className="rounded-xl border p-5"
                style={{
                  borderColor: `${accentColor}1a`,
                  backgroundColor: `${accentColor}06`,
                }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black flex-shrink-0"
                    style={{ backgroundColor: `${accentColor}22`, color: accentColor }}
                  >
                    {idx + 1}
                  </div>
                  <h3 className="font-bold text-foreground text-[15px] flex items-center gap-2">
                    <BookOpen size={13} style={{ color: accentColor }} />
                    {mod.title}
                  </h3>
                  <span className="ml-auto text-[11px] text-muted-foreground flex-shrink-0">
                    {mod.topics.length} topics
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {mod.topics.map((topic) => (
                    <div key={topic} className="flex items-start gap-2 text-[12px] text-muted-foreground">
                      <CheckCircle2
                        size={13}
                        className="mt-0.5 flex-shrink-0"
                        style={{ color: accentColor }}
                      />
                      <span className="leading-snug">{topic}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer CTA */}
        <div
          className="flex items-center justify-between gap-4 p-5 border-t flex-shrink-0 flex-wrap"
          style={{ borderColor: `${accentColor}22` }}
        >
          <div>
            <p className="text-[13px] font-semibold text-foreground">Ready to start your DBA journey?</p>
            <p className="text-[12px] text-muted-foreground">Limited seats — batch starts soon.</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-lg text-[13px] font-semibold border transition-all"
              style={{ borderColor: `${accentColor}40`, color: accentColor }}
            >
              Close
            </button>
            <Link
              href="/contact"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-[13px] font-bold transition-all hover:opacity-90"
              style={{ backgroundColor: accentColor, color: "#fff" }}
            >
              Enroll Now <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

// Export logo components for use in CoursesPreview
export { PGLogo, MySQLLogo };
