import Link from "next/link";
import { Star, ExternalLink, ArrowRight } from "lucide-react";
import { reviews, reviewStats } from "@/data/reviews";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={13}
          fill={i < rating ? "#30D5C8" : "none"}
          style={{ color: "#30D5C8" }}
        />
      ))}
    </div>
  );
}

function JustdialBadge() {
  return (
    <a
      href={reviewStats.sourceUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full transition-all hover:opacity-80"
      style={{
        backgroundColor: "rgba(255, 88, 0, 0.12)",
        border: "1px solid rgba(255, 88, 0, 0.25)",
        color: "#FF5800",
      }}
    >
      <span
        className="w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-black text-white"
        style={{ backgroundColor: "#FF5800" }}
      >
        JD
      </span>
      Justdial Verified
      <ExternalLink size={10} />
    </a>
  );
}

// Category label styling
const categoryStyle: Record<string, { bg: string; color: string; label: string }> = {
  course: { bg: "rgba(48,213,200,0.1)", color: "#30D5C8", label: "Course Review" },
  training: { bg: "rgba(51,103,145,0.12)", color: "#336791", label: "Training" },
  placement: { bg: "rgba(52,211,153,0.1)", color: "#34d399", label: "Placement" },
};

export default function TestimonialsPreview() {
  const featured = reviews.slice(0, 6);

  return (
    <section className="py-14 px-4 sm:px-6 lg:px-8 bg-card/20 border-t border-border">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-4"
            style={{
              backgroundColor: "rgba(48,213,200,0.1)",
              border: "1px solid rgba(48,213,200,0.25)",
              color: "#30D5C8",
            }}
          >
            <Star size={12} />
            Student Reviews
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
            What Our Students Say
          </h2>
          <p className="text-muted-foreground mb-5 text-[14px] leading-relaxed">
            Genuine reviews from real students — sourced directly from Justdial.
          </p>

          {/* Stats bar */}
          <div className="inline-flex flex-wrap items-center justify-center gap-6 px-8 py-4 rounded-2xl border border-border bg-card">
            <div className="text-center">
              <div className="text-2xl font-extrabold" style={{ color: "#30D5C8" }}>
                {reviewStats.total}+
              </div>
              <div className="text-[11px] text-muted-foreground">Total Ratings</div>
            </div>
            <div className="w-px h-10 bg-border hidden sm:block" />
            <div className="text-center">
              <div className="text-2xl font-extrabold" style={{ color: "#30D5C8" }}>
                {reviewStats.average}
              </div>
              <div className="text-[11px] text-muted-foreground">Avg Rating</div>
            </div>
            <div className="w-px h-10 bg-border hidden sm:block" />
            <div className="text-center">
              <div className="text-2xl font-extrabold" style={{ color: "#30D5C8" }}>
                {reviewStats.fiveStars}+
              </div>
              <div className="text-[11px] text-muted-foreground">5★ Reviews</div>
            </div>
            <div className="w-px h-10 bg-border hidden sm:block" />
            <div className="text-center">
              <JustdialBadge />
              <div className="text-[11px] text-muted-foreground mt-1">Verified Source</div>
            </div>
          </div>
        </div>

        {/* Review Cards — 3 column grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-7">
          {featured.map((review) => {
            const cat = categoryStyle[review.category] ?? categoryStyle.course;
            return (
              <div
                key={review.id}
                className="rounded-xl border p-5 flex flex-col gap-3.5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                style={{
                  backgroundColor: "var(--card)",
                  borderColor: "rgba(255,255,255,0.06)",
                }}
              >
                {/* Reviewer */}
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-[12px] font-bold text-white flex-shrink-0"
                    style={{ backgroundColor: "#30D5C8", color: "#0a0a0a" }}
                  >
                    {review.avatar}
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-[13px] text-foreground truncate">{review.name}</p>
                    <p className="text-[11px] text-muted-foreground">{review.date}</p>
                  </div>
                  <div className="ml-auto flex-shrink-0">
                    <JustdialBadge />
                  </div>
                </div>

                <StarRating rating={review.rating} />

                <p className="text-[12px] text-muted-foreground leading-relaxed flex-1">
                  &quot;{review.review}&quot;
                </p>

                <div
                  className="text-[10px] font-semibold px-2.5 py-1 rounded-full self-start"
                  style={{ backgroundColor: cat.bg, color: cat.color }}
                >
                  {cat.label}
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <a
            href={reviewStats.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg border text-[13px] font-semibold transition-all duration-200 hover:bg-[rgba(255,88,0,0.08)]"
            style={{ borderColor: "rgba(255,88,0,0.4)", color: "#FF5800" }}
          >
            <span
              className="w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-black text-white"
              style={{ backgroundColor: "#FF5800" }}
            >
              JD
            </span>
            See All 170+ Reviews on Justdial
            <ExternalLink size={13} />
          </a>
        </div>
      </div>
    </section>
  );
}
