import Link from "next/link";
import { Github, Youtube, Linkedin, Send, Mail, Database } from "lucide-react";
import { siteConfig } from "@/data/site";

const footerLinks = {
  Programs: [
    { label: "PostgreSQL DBA Training", href: "/courses" },
    { label: "MySQL DBA Training", href: "/courses" },
    { label: "Weekend Certification Class", href: "/certification" },
    { label: "Exam Assistance", href: "/certification" },
  ],
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Student Reviews", href: "/reviews" },
    { label: "Contact Us", href: "/contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand - Restored to original ST style */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-6 group">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 transition-all border border-[#30D5C8]/20 group-hover:scale-110"
                style={{ backgroundColor: "#30D5C8", color: "#0a0a0a" }}
              >
                ST
              </div>
              <div>
                <span className="font-bold text-[16px] text-foreground block">
                  Sahasra Technologies
                </span>
                <span className="text-[10px] text-muted-foreground font-medium tracking-wide">
                  Corporate Training & Consulting
                </span>
              </div>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6 max-w-sm">
              Sahasra Technologies is a premier institute for specialized database administration training and consulting. 
              We empower students and enterprises with the skills to master PostgreSQL and MySQL from scratch.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {[
                { icon: Youtube, href: siteConfig.social.youtube, label: "YouTube" },
                { icon: Linkedin, href: siteConfig.social.linkedin, label: "LinkedIn" },
                { icon: Github, href: siteConfig.social.github, label: "GitHub" },
                { icon: Send, href: siteConfig.social.telegram, label: "Telegram" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-[#30D5C8] hover:border-[#30D5C8] transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Spacer if needed for better grid alignment */}
          <div className="hidden lg:block lg:col-span-1" />

          {/* Links */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h4 className="font-semibold text-foreground mb-4 text-sm">{group}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-muted-foreground hover:text-[#30D5C8] transition-colors duration-200 text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="py-5 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-muted-foreground text-xs">
            © {new Date().getFullYear()} Sahasra Technologies. All rights reserved.
          </p>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Database size={12} className="text-[#30D5C8]" />
            <span>Premier Institute for PostgreSQL & MySQL Excellence</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
