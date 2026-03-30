"use client";
import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "Do I need prior DBA experience to join?",
    answer: "No. Our courses are designed to take you from scratch to advanced. We cover Linux basics and fundamental database concepts before moving into core administration.",
  },
  {
    question: "Are these live sessions or recorded videos?",
    answer: "We focus on live interactive sessions with real-time laboratory labs. However, we also provide session recordings for your future reference and revision.",
  },
  {
    question: "How do the real-time scenarios work?",
    answer: "During the course, you will be given 20–25 actual production scenarios that a DBA faces in a real corporate environment, such as performance tuning under load or major version upgrades.",
  },
  {
    question: "Will I get help with certifications?",
    answer: "Absolutely. We conduct special weekend sessions focused solely on certification questions and preparing you for industry-recognized exams for PostgreSQL and MySQL.",
  },
  {
    question: "Is there a weekend batch available?",
    answer: "Yes, we offer both weekday and weekend batches to accommodate working professionals. You can reach out via WhatsApp to get the current schedule.",
  },
  {
      question: "What support do you provide after the course?",
      answer: "We offer career guidance, interview preparation, and mentorship. Even after the course, students often stay connected for advice on real-world production issues."
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-border">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#30D5C8]/10 text-[#30D5C8] rounded-full text-xs font-bold uppercase tracking-widest mb-4">
            <HelpCircle size={14} /> Questions?
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-4">Frequently Asked Questions</h2>
          <p className="text-muted-foreground">Everything you need to know about our DBA training programs.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="border border-border rounded-2xl overflow-hidden bg-card/30 transition-all hover:bg-card/50"
            >
              <button
                className="w-full px-6 py-5 flex items-center justify-between text-left transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="text-[15px] font-bold text-foreground pr-4">{faq.question}</span>
                <ChevronDown 
                  className={`w-5 h-5 text-muted-foreground transition-transform duration-300 ${openIndex === index ? "rotate-180" : ""}`} 
                />
              </button>
              
              <div 
                className={`px-6 transition-all duration-300 ease-in-out overflow-hidden ${openIndex === index ? "max-h-96 pb-6" : "max-h-0"}`}
              >
                <div className="h-px bg-border mb-4 w-full" />
                <p className="text-muted-foreground text-[14px] leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
