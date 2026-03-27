import type { Metadata } from "next";
import { Star, MessageSquare, Quote } from "lucide-react";
import { reviews, reviewStats } from "@/data/reviews";

export const metadata: Metadata = {
  title: "Reviews & Testimonials",
  description: "Real feedback from corporate clients, professionals, students, and project collaborators about our database and AI services.",
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={16}
          fill={i < rating ? "#30D5C8" : "none"}
          style={{ color: "#30D5C8" }}
        />
      ))}
    </div>
  );
}

export default function ReviewsPage() {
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
          <MessageSquare size={12} /> Testimonials
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground mb-4">
          Reviews & Testimonials
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
          See what our database services, training programs, and consulting projects have meant to our clients and students.
        </p>
      </section>

      {/* Stats Summary */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center p-8 rounded-3xl border border-border bg-card/50">
            <div>
              <div className="text-5xl font-extrabold mb-2" style={{ color: "#30D5C8" }}>{reviewStats.total}</div>
              <div className="text-sm font-medium text-muted-foreground uppercase tracking-widest">Total Reviews</div>
            </div>
            <div className="border-x border-border hidden md:block">
              <div className="text-5xl font-extrabold mb-2" style={{ color: "#30D5C8" }}>{reviewStats.average}</div>
              <div className="text-sm font-medium text-muted-foreground uppercase tracking-widest">Average Rating</div>
            </div>
            <div className="md:hidden border-y border-border py-6 my-6">
               <div className="text-5xl font-extrabold mb-2" style={{ color: "#30D5C8" }}>{reviewStats.average}</div>
               <div className="text-sm font-medium text-muted-foreground uppercase tracking-widest">Average Rating</div>
            </div>
            <div>
              <div className="text-5xl font-extrabold mb-2" style={{ color: "#30D5C8" }}>{reviewStats.fiveStars}</div>
              <div className="text-sm font-medium text-muted-foreground uppercase tracking-widest">5-Star Reviews</div>
            </div>
          </div>
          <div className="mt-8 flex items-center justify-center gap-4">
            <span className="text-sm text-muted-foreground">Certified on</span>
            <div className="flex items-center gap-1 font-bold text-foreground">
               <span className="text-[#00b67a] text-xl">★</span> Trustpilot <span className="text-muted-foreground font-medium ml-1 text-sm">{reviewStats.trustpilot}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews List */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="rounded-2xl border p-8 flex flex-col gap-5 relative group"
                style={{ backgroundColor: "var(--card)", borderColor: "rgba(255,255,255,0.06)" }}
              >
                <Quote className="absolute top-6 right-8 opacity-5 text-[#30D5C8]" size={40} />
                
                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold text-[#0a0a0a] flex-shrink-0"
                    style={{ backgroundColor: "#30D5C8" }}
                  >
                    {review.avatar}
                  </div>
                  <div>
                    <p className="font-bold text-base text-foreground">{review.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {review.role}{review.company ? ` · ${review.company}` : ""}
                    </p>
                  </div>
                </div>

                <StarRating rating={review.rating} />

                <p className="text-muted-foreground text-sm leading-relaxed flex-1 italic">
                  &quot;{review.review}&quot;
                </p>

                <div className="flex items-center justify-between mt-4">
                   <div
                    className="text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider"
                    style={{ backgroundColor: "rgba(48,213,200,0.1)", color: "#30D5C8" }}
                   >
                     {review.category}
                   </div>
                   <span className="text-[10px] text-muted-foreground">{new Date(review.date).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
