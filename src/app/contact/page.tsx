"use client";
import React, { useState } from "react";
import Image from "next/image";
import PhoneInput, { isValidPhoneNumber } from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import { Mail, Send, Phone, MessageSquare, MapPin, ChevronRight, CheckCircle2, Youtube, Database } from "lucide-react";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [mobileValue, setMobileValue] = useState<string | undefined>();
  const [formData, setFormData] = useState({
    firstName: "", lastName: "", email: "", mobile: "", service: "Database Administration", message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // --- Frontend Validation ---
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!mobileValue || !isValidPhoneNumber(mobileValue)) {
      setError("Please enter a valid mobile number for the selected country.");
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, mobile: mobileValue }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setIsSubmitted(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to send. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 text-center border-b border-border relative overflow-hidden">
        <div
          className="absolute inset-0 -z-10"
          style={{
            background: "radial-gradient(ellipse 70% 50% at 50% -10%, rgba(48,213,200,0.1) 0%, transparent 70%)",
          }}
        />
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-5 bg-card/40 border border-border"
        >
          <Mail size={12} className="text-[#30D5C8]" /> 
          <span className="text-foreground/80">Support Center</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground mb-4">
          Professional Consultation & Support
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
          Need expert advice on database administration or certification planning? 
          Reach out through any of our official channels below.
        </p>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-10">
            
            {/* Contact Info */}
            <div className="flex flex-col">
              <h2 className="text-2xl font-extrabold text-foreground mb-4">Reach Out Directly</h2>
              <div className="space-y-3 mb-4">
                
                {/* Official Email */}
                <div className="group flex items-start gap-4 p-3 rounded-2xl border border-transparent transition-all duration-300 hover:bg-card/30 hover:border-border">
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 border transition-all shadow-sm"
                    style={{ backgroundColor: "rgba(59, 130, 246, 0.08)", borderColor: "rgba(59, 130, 246, 0.2)" }}
                  >
                    <Mail size={24} className="text-blue-500" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-foreground mb-1">Official Email</h3>
                    <p className="text-muted-foreground text-sm mb-2 italic">For business & registration inquiries.</p>
                    <a href={`mailto:${siteConfig.contact.email}`} className="text-blue-500 font-bold hover:underline transition-all">
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>

                {/* WhatsApp Support */}
                <div className="group flex items-start gap-4 p-3 rounded-2xl border border-transparent transition-all duration-300 hover:bg-card/30 hover:border-border">
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 border transition-all shadow-sm"
                    style={{ backgroundColor: "rgba(37, 211, 102, 0.08)", borderColor: "rgba(37, 211, 102, 0.2)" }}
                  >
                    <MessageSquare size={24} className="text-[#25D366]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-foreground mb-1">WhatsApp Support</h3>
                    <p className="text-muted-foreground text-sm mb-2 italic">Instant responses for course queries.</p>
                    <a href={siteConfig.contact.whatsapp} target="_blank" rel="noreferrer" className="text-[#25D366] font-bold hover:underline">
                      {siteConfig.contact.whatsappDisplay}
                    </a>
                  </div>
                </div>

                {/* 24/7 Mobile Hotline */}
                <div className="group flex items-start gap-4 p-3 rounded-2xl border border-transparent transition-all duration-300 hover:bg-card/30 hover:border-border">
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 border transition-all shadow-sm"
                    style={{ backgroundColor: "rgba(48, 213, 200, 0.08)", borderColor: "rgba(48, 213, 200, 0.2)" }}
                  >
                    <Phone size={24} className="text-[#30D5C8]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-foreground mb-1">Mobile Hotline</h3>
                    <p className="text-muted-foreground text-sm mb-2 italic">Call us for immediate assistance.</p>
                    <div className="flex flex-col gap-1">
                      <a href={`tel:${siteConfig.contact.phone1}`} className="text-foreground font-semibold hover:text-[#30D5C8] transition-all">
                        {siteConfig.contact.phone1}
                      </a>
                      <a href={`tel:${siteConfig.contact.phone2}`} className="text-foreground font-semibold hover:text-[#30D5C8] transition-all">
                        {siteConfig.contact.phone2}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Training Demos */}
                <div className="group flex items-start gap-4 p-3 rounded-2xl border border-transparent transition-all duration-300 hover:bg-card/30 hover:border-border">
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 border transition-all shadow-sm"
                    style={{ backgroundColor: "rgba(239, 68, 68, 0.08)", borderColor: "rgba(239, 68, 68, 0.2)" }}
                  >
                    <Youtube size={24} className="text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-foreground mb-1">Training Demos</h3>
                    <p className="text-muted-foreground text-sm mb-2 italic">Watch our session on YouTube.</p>
                    <a href={siteConfig.social.youtube} target="_blank" rel="noreferrer" className="text-red-600 font-bold hover:underline">
                       @postgresqldbatrainingbyram
                    </a>
                  </div>
                </div>

                {/* Office Location */}
                <div className="group flex items-start gap-4 p-3 rounded-2xl border border-transparent transition-all duration-300 hover:bg-card/30 hover:border-border">
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 border transition-all shadow-sm"
                    style={{ backgroundColor: "rgba(249, 115, 22, 0.08)", borderColor: "rgba(249, 115, 22, 0.2)" }}
                  >
                    <MapPin size={24} className="text-orange-500" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-foreground mb-1">Office Location</h3>
                    <p className="text-muted-foreground text-sm mb-2 italic">Visit our Hydarabad center.</p>
                    <p className="font-semibold text-foreground">
                      {siteConfig.contact.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-card border border-border rounded-[32px] p-5 sm:p-7 shadow-sm relative h-full flex flex-col">
              <div 
                className="absolute top-0 right-0 w-32 h-32 opacity-[0.03]"
                style={{ background: "radial-gradient(circle, #30D5C8 0%, transparent 70%)" }}
              />
              {isSubmitted ? (
                <div className="text-center py-20 animate-in fade-in zoom-in duration-500">
                  <div className="w-20 h-20 rounded-full bg-[#30D5C8]/10 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 size={40} className="text-[#30D5C8]" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-foreground mb-4">Inquiry Received</h3>
                  <p className="text-muted-foreground mb-8">
                    We&apos;ve received your request. &quot;The DBA Admin&quot; team will contact you back via the provided email within 24 hours.
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="px-6 py-2.5 rounded-xl border border-border text-foreground font-semibold transition-all hover:bg-accent"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <div className="space-y-4 flex flex-col flex-1">
                  <div className="items-center gap-4 hidden sm:flex">
                    <div className="w-11 h-11 rounded-2xl bg-[#30D5C8]/10 flex items-center justify-center flex-shrink-0">
                      <Database size={22} className="text-[#30D5C8]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground">Have a Specific Question?</h4>
                      <p className="text-xs text-muted-foreground">Fill out the form below for a technical consultation.</p>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4 flex flex-col flex-1">
                    {/* Row 1: First Name + Last Name */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label htmlFor="firstName" className="text-sm font-semibold text-foreground/90">First Name <span className="text-red-500">*</span></label>
                        <input 
                          required
                          type="text" 
                          id="firstName"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleChange}
                          placeholder="e.g. Ravi"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-[#30D5C8]/20 focus:border-[#30D5C8] transition-all text-sm"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label htmlFor="lastName" className="text-sm font-semibold text-foreground/90">Last Name</label>
                        <input 
                          type="text" 
                          id="lastName"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleChange}
                          placeholder="e.g. Kumar (Optional)"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-[#30D5C8]/20 focus:border-[#30D5C8] transition-all text-sm"
                        />
                      </div>
                    </div>

                    {/* Row 2: Email */}
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-sm font-semibold text-foreground/90">Email Address <span className="text-red-500">*</span></label>
                      <input 
                        required
                        type="email" 
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Email for reply"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-[#30D5C8]/20 focus:border-[#30D5C8] transition-all text-sm"
                      />
                    </div>

                    {/* Row 3: Mobile Row using react-phone-number-input */}
                    <div className="space-y-1.5 mobile-input-container">
                      <label htmlFor="mobile" className="text-sm font-semibold text-foreground/90">Mobile Number <span className="text-red-500">*</span></label>
                      <PhoneInput
                        placeholder="Enter mobile number"
                        value={mobileValue}
                        onChange={setMobileValue}
                        defaultCountry="IN"
                        international
                        className="w-full h-[45px] px-3.5 rounded-xl border border-border bg-background focus-within:ring-2 focus-within:ring-[#30D5C8]/20 focus-within:border-[#30D5C8] transition-all text-sm font-medium"
                      />
                      <style jsx global>{`
                        .mobile-input-container .PhoneInputInput {
                          border: none;
                          background: transparent;
                          outline: none;
                          font-size: 0.875rem;
                          padding-left: 10px;
                        }
                        .mobile-input-container .PhoneInputCountry {
                          margin-right: 5px;
                        }
                      `}</style>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="service" className="text-sm font-semibold text-foreground/90">Primary Focus Area <span className="text-red-500">*</span></label>
                      <select 
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-[#30D5C8]/20 focus:border-[#30D5C8] transition-all appearance-none text-sm font-medium"
                      >
                        <option>Database Administration</option>
                        <option>Cloud Infrastructure</option>
                        <option>Professional Training</option>
                        <option>Mentorship</option>
                        <option>Certification Assistance</option>
                        <option>Other/General Inquiry</option>
                      </select>
                    </div>

                    <div className="space-y-1.5 flex flex-col flex-1">
                      <label htmlFor="message" className="text-sm font-semibold text-foreground/90">Discuss your requirements</label>
                      <textarea 
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Detail your project or learning roadmap (Optional)"
                        className="w-full flex-1 px-3.5 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-[#30D5C8]/20 focus:border-[#30D5C8] transition-all resize-none shadow-sm text-sm"
                      ></textarea>
                    </div>

                    {error && (
                      <p className="text-red-500 text-xs text-center">{error}</p>
                    )}
                    <button 
                      type="submit"
                      disabled={isLoading}
                      className="w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all hover:translate-y-[-2px] hover:shadow-lg active:translate-y-0 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
                      style={{ backgroundColor: "#30D5C8", color: "#0a0a0a" }}
                    >
                      {isLoading ? (
                        <>
                          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                          </svg>
                          Sending...
                        </>
                      ) : (
                        <>
                          Process My Request
                          <ChevronRight size={18} />
                        </>
                      )}
                    </button>
                    
                    <p className="text-[11px] text-center text-muted-foreground/80 mt-4 leading-relaxed">
                      All communications are secure and confidential. 
                      Response time is usually within 12-24 hours.
                    </p>
                  </form>
                </div>
              )}
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
