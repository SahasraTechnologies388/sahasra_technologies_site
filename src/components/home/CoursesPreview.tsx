"use client";

import { useState } from "react";
import { Clock, ArrowRight, CheckCircle2, BookOpen, Users, Award } from "lucide-react";
import Link from "next/link";
import { courses, type Course } from "@/data/courses";
import CourseCurriculumModal from "./CourseCurriculumModal";

// PostgreSQL official-style logo
function PGLogo() {
  return (
    <svg width="48" height="48" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
      <rect width="60" height="60" rx="14" fill="#336791" />
      <text x="50%" y="52%" dominantBaseline="middle" textAnchor="middle"
        fill="white" fontSize="22" fontWeight="900" fontFamily="'Georgia', serif"
        letterSpacing="-1">
        PG
      </text>
    </svg>
  );
}

// MySQL official-style logo
function MySQLLogo() {
  return (
    <svg width="48" height="48" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
      <rect width="60" height="60" rx="14" fill="#00758F" />
      <text x="50%" y="52%" dominantBaseline="middle" textAnchor="middle"
        fill="white" fontSize="18" fontWeight="900" fontFamily="'Georgia', serif"
        letterSpacing="-0.5">
        MY
      </text>
    </svg>
  );
}

function CourseCard({ course, onViewCurriculum }: { course: Course; onViewCurriculum: () => void }) {
  const isPostgres = course.id === "postgresql-masterclass";
  const color = course.color;
  const totalTopics = course.modules.reduce((acc, m) => acc + m.topics.length, 0);

  return (
    <div
      className="group flex flex-col rounded-2xl border transition-all duration-300 hover:-translate-y-1 overflow-hidden"
      style={{
        backgroundColor: "var(--card)",
        borderColor: `${color}30`,
        boxShadow: `0 0 0 1px ${color}18`,
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow = `0 12px 40px ${color}20, 0 0 0 1px ${color}35`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 0 1px ${color}18`;
      }}
    >
      {/* Top accent stripe */}
      <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${color}, ${color}80)` }} />

      <div className="p-6 flex flex-col flex-1 gap-5">
        {/* Header row */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            {isPostgres ? <PGLogo /> : <MySQLLogo />}
            <div>
              <h3 className="text-lg font-bold text-foreground leading-tight">{course.title}</h3>
              <p className="text-[12px] font-semibold" style={{ color }}>{course.subtitle}</p>
            </div>
          </div>
          {course.badge && (
            <span
              className="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full flex-shrink-0"
              style={{ backgroundColor: `${color}18`, color }}
            >
              {course.badge}
            </span>
          )}
        </div>

        {/* Meta Pills */}
        <div className="flex flex-wrap gap-2">
          <span className="flex items-center gap-1.5 text-[12px] text-muted-foreground bg-accent/50 px-3 py-1 rounded-full">
            <Clock size={11} style={{ color }} /> {course.duration}
          </span>
          <span className="flex items-center gap-1.5 text-[12px] text-muted-foreground bg-accent/50 px-3 py-1 rounded-full">
            <BookOpen size={11} style={{ color }} /> {course.modules.length} Modules
          </span>
          <span className="flex items-center gap-1.5 text-[12px] text-muted-foreground bg-accent/50 px-3 py-1 rounded-full">
            <CheckCircle2 size={11} style={{ color }} /> {totalTopics} Topics
          </span>
          <span className="flex items-center gap-1.5 text-[12px] text-muted-foreground bg-accent/50 px-3 py-1 rounded-full">
            <Award size={11} style={{ color }} /> {course.level}
          </span>
        </div>

        {/* Description */}
        <p className="text-[13px] text-muted-foreground leading-relaxed line-clamp-3">
          {course.description}
        </p>

        {/* Modules preview - first 4 */}
        <div className="space-y-2">
          <p className="text-[11px] uppercase tracking-widest font-bold text-muted-foreground">
            Course Highlights
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {course.modules.slice(0, 4).map((mod) => (
              <div key={mod.title} className="flex items-center gap-2 text-[12px] text-muted-foreground">
                <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
                {mod.title}
              </div>
            ))}
          </div>
          <p className="text-[11px] text-muted-foreground">
            + {course.modules.length - 4} more modules →
          </p>
        </div>

        {/* Instructor */}
        <div
          className="flex items-center gap-3 p-3 rounded-xl border"
          style={{ borderColor: `${color}20`, backgroundColor: `${color}08` }}
        >
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-black flex-shrink-0"
            style={{ backgroundColor: color, color: "#fff" }}
          >
            RV
          </div>
          <div>
            <p className="text-[12px] font-semibold text-foreground">{course.instructor}</p>
            <p className="text-[11px] text-muted-foreground">{course.phone}</p>
          </div>
          <Users size={14} className="ml-auto flex-shrink-0" style={{ color }} />
        </div>

        {/* CTAs */}
        <div className="flex gap-3 mt-auto">
          <button
            onClick={onViewCurriculum}
            className="flex-1 py-2.5 rounded-xl text-[13px] font-bold text-center transition-all border hover:opacity-90"
            style={{ borderColor: `${color}40`, color, backgroundColor: `${color}0d` }}
          >
            View Full Curriculum
          </button>
          <Link
            href="/contact"
            className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-[13px] font-bold transition-all hover:opacity-90"
            style={{ backgroundColor: color, color: "#fff" }}
          >
            Enroll <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function CoursesPreview() {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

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
            <BookOpen size={12} />
            Professional Courses
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
            Two Courses. One Expert. Real Skills.
          </h2>
          <p className="text-muted-foreground text-[14px] max-w-2xl mx-auto leading-relaxed">
            Deep-dive DBA training from 50 to 60+ hours — taught by <strong>The DBA Admin</strong> with 15+ years of 
            industry experience. Beginner to advanced in a single comprehensive program.
          </p>
        </div>

        {/* Course Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onViewCurriculum={() => setSelectedCourse(course)}
            />
          ))}
        </div>

        {/* Info strip */}
        <div className="mt-8 text-center">
          <p className="text-[13px] text-muted-foreground">
            Click <span className="font-semibold text-foreground">&quot;View Full Curriculum&quot;</span> on any course to see the complete module-by-module syllabus.
          </p>
        </div>
      </div>

      {/* Modal */}
      {selectedCourse && (
        <CourseCurriculumModal
          course={selectedCourse}
          onClose={() => setSelectedCourse(null)}
        />
      )}
    </section>
  );
}
