"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu, X, Sun, Moon,
  Home, BookOpen, Award, MessageSquare, Star,
  Database
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    requestAnimationFrame(() => {
      const isDarkTheme = document.documentElement.classList.contains("dark");
      if (isDarkTheme !== isDark) {
        setIsDark(isDarkTheme);
      }
    });
  }, [isDark]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const html = document.documentElement;
    const next = !isDark;
    html.classList.toggle("dark", next);
    setIsDark(next);
  };

  const navLinks = [
    { label: "Home", href: "/", icon: Home },
    { label: "Courses", href: "/courses", icon: BookOpen },
    { label: "Certification", href: "/certification", icon: Award },
    { label: "Reviews", href: "/reviews", icon: Star },
    { label: "Contact", href: "/contact", icon: MessageSquare },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border shadow-sm py-2"
          : "bg-transparent py-4"
      )}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative flex items-center justify-between h-16 sm:h-20">

          {/* Logo - Stylized ST Text Logo */}
          <div className="flex-shrink-0 w-52 sm:w-64">
            <Link href="/" className="flex items-center gap-4 group">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#30D5C8] flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110">
                  <span className="text-[#0a0a0a] font-black text-xl italic select-none">ST</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-black text-xl sm:text-2xl tracking-tighter text-foreground -mb-1">
                    SAHASRA
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] font-black text-[#30D5C8] uppercase tracking-[0.1em]">
                      Technologies
                    </span>
                    <span className="text-[#30D5C8] font-black text-[10px] italic opacity-60">ST</span>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          {/* Desktop Nav - Bolder and Larger */}
          <div className="hidden lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:flex items-center gap-2">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2.5 px-4 py-2.5 rounded-2xl text-[15px] font-extrabold transition-all duration-200 active:scale-95",
                    isActive
                      ? "text-[#30D5C8] bg-[#30D5C8]/10 shadow-[0_0_20px_rgba(48,213,200,0.1)]"
                      : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                  )}
                >
                  <Icon size={18} className={isActive ? "text-[#30D5C8]" : "text-muted-foreground"} />
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Right Utils */}
          <div className="flex items-center gap-3 sm:gap-5 flex-shrink-0">
            <button
              onClick={toggleTheme}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all border border-transparent hover:border-white/10"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <a
              href="https://wa.me/917603901696"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-2 px-7 py-3.5 rounded-2xl font-black text-sm transition-all hover:scale-105 active:scale-95 shadow-[0_8px_25px_rgba(48,213,200,0.3)]"
              style={{ backgroundColor: "#30D5C8", color: "#0a0a0a" }}
            >
              <Database size={16} />
              ENROLL NOW
            </a>

            <button
              className="lg:hidden w-10 h-10 rounded-xl flex items-center justify-center text-muted-foreground"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={cn(
          "lg:hidden absolute top-full left-0 right-0 overflow-hidden transition-all duration-300 bg-background/95 backdrop-blur-2xl border-b border-border",
          isOpen ? "max-h-[400px] py-4" : "max-h-0"
        )}>
          <div className="px-4 space-y-2">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "flex items-center gap-4 px-4 py-3.5 rounded-2xl text-sm font-bold",
                    isActive ? "text-[#30D5C8] bg-[#30D5C8]/10" : "text-muted-foreground"
                  )}
                >
                  <Icon size={18} />
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </header>
  );
}
