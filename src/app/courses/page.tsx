"use client";

import type { Metadata } from "next";
import { useState } from "react";
import { Clock, CheckCircle2, ArrowRight, BookOpen, Users, Award } from "lucide-react";
import { courses, type Course } from "@/data/courses";
import CourseCurriculumModal from "@/components/home/CourseCurriculumModal";

function PGLogo() {
  return (
    <svg width="52" height="52" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
      <rect width="60" height="60" rx="14" fill="#336791" />
      <text x="50%" y="52%" dominantBaseline="middle" textAnchor="middle"
        fill="white" fontSize="22" fontWeight="900" fontFamily="Georgia, serif" letterSpacing="-1">PG</text>
    </svg>
  );
}

function MySQLLogo() {
  return (
    <svg width="52" height="52" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
      <rect width="60" height="60" rx="14" fill="#00758F" />
      <text x="50%" y="52%" dominantBaseline="middle" textAnchor="middle"
        fill="white" fontSize="18" fontWeight="900" fontFamily="Georgia, serif" letterSpacing="-0.5">MY</text>
    </svg>
  );
}

export default function CoursesPage() {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 text-center border-b border-border relative overflow-hidden">
        <div
          className="absolute inset-0 -z-10"
          style={{ background: "radial-gradient(ellipse 70% 50% at 50% -10%, rgba(48,213,200,0.1) 0%, transparent 70%)" }}
        />
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-5"
          style={{ backgroundColor: "rgba(48,213,200,0.1)", border: "1px solid rgba(48,213,200,0.25)", color: "#30D5C8" }}
        >
          <BookOpen size={12} /> DBA Training Programs
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
          Professional DBA Certification Courses
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-[15px] leading-relaxed">
          Two comprehensive programs — PostgreSQL &amp; MySQL — taught by <strong className="text-foreground">The DBA Admin</strong> with 16+ years of production DBA experience. Real labs, real scenarios, real certifications.
        </p>
      </section>

      {/* Course Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {courses.map((course) => {
              const isPostgres = course.id === "postgresql-masterclass";
              const color = course.color;
              const totalTopics = course.modules.reduce((acc, m) => acc + m.topics.length, 0);
              return (
                <div
                  key={course.id}
                  className="flex flex-col rounded-2xl border overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                  style={{
                    backgroundColor: "var(--card)",
                    borderColor: `${color}30`,
                    boxShadow: `0 0 0 1px ${color}18`,
                  }}
                >
                  {/* Accent top */}
                  <div className="h-1" style={{ background: `linear-gradient(90deg, ${color}, ${color}80)` }} />

                  <div className="p-8 flex flex-col flex-1 gap-6">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-4">
                        {isPostgres ? <PGLogo /> : <MySQLLogo />}
                        <div>
                          <h2 className="text-xl font-bold text-foreground">{course.title}</h2>
                          <p className="text-[13px] font-semibold" style={{ color }}>{course.subtitle}</p>
                        </div>
                      </div>
                      {course.badge && (
                        <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full flex-shrink-0"
                          style={{ backgroundColor: `${color}18`, color }}>
                          {course.badge}
                        </span>
                      )}
                    </div>

                    {/* Pills */}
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

                    <p className="text-[13px] text-muted-foreground leading-relaxed">{course.description}</p>

                    {/* Module highlights */}
                    <div>
                      <p className="text-[11px] uppercase tracking-widest font-bold text-muted-foreground mb-3">Modules Include</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {course.modules.map((mod) => (
                          <div key={mod.title} className="flex items-start gap-2 text-[12px] text-muted-foreground">
                            <CheckCircle2 size={13} className="mt-0.5 flex-shrink-0" style={{ color }} />
                            <span>{mod.title} <span className="text-[10px] opacity-60">({mod.topics.length})</span></span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Instructor */}
                    <div className="flex items-center gap-3 p-3 rounded-xl border"
                      style={{ borderColor: `${color}20`, backgroundColor: `${color}08` }}>
                      <div className="w-9 h-9 rounded-full flex items-center justify-center text-[12px] font-black flex-shrink-0"
                        style={{ backgroundColor: color, color: "#fff" }}>RV</div>
                      <div>
                        <p className="text-[12px] font-semibold text-foreground">{course.instructor}</p>
                        <p className="text-[11px] text-muted-foreground">{course.phone}</p>
                      </div>
                    </div>

                    {/* CTAs */}
                    <div className="flex gap-3 mt-auto">
                      <button
                        onClick={() => setSelectedCourse(course)}
                        className="flex-1 py-3 rounded-xl text-[13px] font-bold border transition-all"
                        style={{ borderColor: `${color}40`, color, backgroundColor: `${color}0d` }}
                      >
                        View Full Curriculum
                      </button>
                      <a
                        href={course.href}
                        className="flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl text-[13px] font-bold transition-all hover:opacity-90"
                        style={{ backgroundColor: color, color: "#fff" }}
                      >
                        Enroll <ArrowRight size={14} />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {selectedCourse && (
        <CourseCurriculumModal course={selectedCourse} onClose={() => setSelectedCourse(null)} />
      )}
    </div>
  );
}
