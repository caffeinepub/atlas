import { Button } from "@/components/ui/button";
import {
  ChevronDown,
  ChevronUp,
  Heart,
  MessageCircle,
  Plus,
  Share2,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const mockShorts = [
  {
    id: 1,
    title: "5 Productivity hacks that changed my life",
    author: "@alexrivera",
    likes: 12800,
    comments: 342,
    shares: 891,
    gradient:
      "linear-gradient(160deg, oklch(0.2 0.08 280) 0%, oklch(0.12 0.06 260) 50%, oklch(0.08 0.04 240) 100%)",
    accent: "oklch(0.65 0.18 280)",
  },
  {
    id: 2,
    title: "This sunset in Bali hit different 🌅",
    author: "@jordankim",
    likes: 34500,
    comments: 1204,
    shares: 4320,
    gradient:
      "linear-gradient(160deg, oklch(0.25 0.09 30) 0%, oklch(0.18 0.07 20) 50%, oklch(0.1 0.05 15) 100%)",
    accent: "oklch(0.78 0.18 35)",
  },
  {
    id: 3,
    title: "How I grew my startup from $0 to $1M ARR",
    author: "@marcuschen",
    likes: 8900,
    comments: 560,
    shares: 2100,
    gradient:
      "linear-gradient(160deg, oklch(0.22 0.07 155) 0%, oklch(0.15 0.05 150) 50%, oklch(0.09 0.03 145) 100%)",
    accent: "oklch(0.7 0.17 155)",
  },
  {
    id: 4,
    title: "Tech news roundup: AI taking over everything?",
    author: "@techatlasai",
    likes: 21300,
    comments: 987,
    shares: 3400,
    gradient:
      "linear-gradient(160deg, oklch(0.18 0.06 195) 0%, oklch(0.12 0.04 200) 50%, oklch(0.08 0.03 205) 100%)",
    accent: "oklch(0.74 0.19 195)",
  },
  {
    id: 5,
    title: "Street food tour: Tokyo ramen edition 🍜",
    author: "@foodieatlas",
    likes: 45000,
    comments: 2340,
    shares: 8900,
    gradient:
      "linear-gradient(160deg, oklch(0.22 0.08 60) 0%, oklch(0.16 0.06 50) 50%, oklch(0.1 0.04 45) 100%)",
    accent: "oklch(0.8 0.16 65)",
  },
];

function formatCount(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return n.toString();
}

export function Shorts() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [likedIds, setLikedIds] = useState<Set<number>>(new Set());

  const short = mockShorts[activeIndex];

  const goUp = () => setActiveIndex((prev) => Math.max(0, prev - 1));
  const goDown = () =>
    setActiveIndex((prev) => Math.min(mockShorts.length - 1, prev + 1));

  const toggleLike = (id: number) => {
    setLikedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-4 py-6">
      <div className="w-full max-w-sm mx-auto relative">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h1
            className="font-display text-xl font-bold"
            style={{
              fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
            }}
          >
            Shorts
          </h1>
          <Button
            data-ocid="shorts.create.button"
            size="sm"
            className="btn-gradient text-primary-foreground h-8 text-xs gap-1.5"
            onClick={() => toast.info("Shorts creation coming soon!")}
          >
            <Plus className="h-3 w-3" />
            Create
          </Button>
        </div>

        {/* Video card */}
        <div
          data-ocid={`shorts.item.${activeIndex + 1}`}
          className="relative rounded-3xl overflow-hidden"
          style={{
            height: "calc(100vh - 280px)",
            minHeight: 480,
            maxHeight: 720,
            background: short.gradient,
            border: "1px solid oklch(0.22 0.015 260)",
            boxShadow: `0 0 40px ${short.accent}15, 0 8px 32px oklch(0 0 0 / 0.6)`,
          }}
        >
          {/* Gradient overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(0deg, oklch(0 0 0 / 0.7) 0%, transparent 40%, transparent 60%, oklch(0 0 0 / 0.3) 100%)",
            }}
          />

          {/* Decorative orb */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full blur-3xl"
            style={{ background: `${short.accent}30` }}
          />

          {/* Play indicator */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full flex items-center justify-center"
            style={{
              background: "oklch(0 0 0 / 0.35)",
              border: "2px solid oklch(1 0 0 / 0.2)",
              backdropFilter: "blur(8px)",
            }}
          >
            <div
              className="w-0 h-0 ml-1"
              style={{
                borderTop: "10px solid transparent",
                borderBottom: "10px solid transparent",
                borderLeft: "18px solid oklch(1 0 0 / 0.9)",
              }}
            />
          </div>

          {/* Bottom info */}
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <p
              className="text-xs font-medium mb-1"
              style={{ color: short.accent }}
            >
              {short.author}
            </p>
            <p className="text-sm font-semibold text-white leading-tight">
              {short.title}
            </p>
          </div>

          {/* Right action buttons */}
          <div className="absolute right-3 bottom-16 flex flex-col gap-4 items-center">
            <button
              type="button"
              data-ocid="shorts.like.toggle"
              className="flex flex-col items-center gap-1 group"
              onClick={() => toggleLike(short.id)}
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 group-hover:scale-110"
                style={{
                  background: likedIds.has(short.id)
                    ? "oklch(0.62 0.22 25 / 0.9)"
                    : "oklch(0 0 0 / 0.4)",
                  backdropFilter: "blur(8px)",
                  border: "1px solid oklch(1 0 0 / 0.15)",
                }}
              >
                <Heart
                  className="h-5 w-5"
                  style={{
                    color: likedIds.has(short.id) ? "white" : "oklch(0.9 0 0)",
                    fill: likedIds.has(short.id) ? "white" : "none",
                  }}
                />
              </div>
              <span className="text-xs text-white/80 font-medium">
                {formatCount(short.likes + (likedIds.has(short.id) ? 1 : 0))}
              </span>
            </button>

            <button
              type="button"
              data-ocid="shorts.comment.button"
              className="flex flex-col items-center gap-1 group"
              onClick={() => toast.info("Comments coming soon!")}
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 group-hover:scale-110"
                style={{
                  background: "oklch(0 0 0 / 0.4)",
                  backdropFilter: "blur(8px)",
                  border: "1px solid oklch(1 0 0 / 0.15)",
                }}
              >
                <MessageCircle className="h-5 w-5 text-white/90" />
              </div>
              <span className="text-xs text-white/80 font-medium">
                {formatCount(short.comments)}
              </span>
            </button>

            <button
              type="button"
              data-ocid="shorts.share.button"
              className="flex flex-col items-center gap-1 group"
              onClick={() => toast.info("Share coming soon!")}
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 group-hover:scale-110"
                style={{
                  background: "oklch(0 0 0 / 0.4)",
                  backdropFilter: "blur(8px)",
                  border: "1px solid oklch(1 0 0 / 0.15)",
                }}
              >
                <Share2 className="h-5 w-5 text-white/90" />
              </div>
              <span className="text-xs text-white/80 font-medium">
                {formatCount(short.shares)}
              </span>
            </button>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-4 mt-4">
          <button
            type="button"
            data-ocid="shorts.pagination_prev"
            disabled={activeIndex === 0}
            onClick={goUp}
            className="p-2.5 rounded-xl border border-border disabled:opacity-30 transition-all hover:bg-white/5 disabled:cursor-not-allowed"
          >
            <ChevronUp className="h-5 w-5 text-foreground" />
          </button>

          <span className="text-sm text-muted-foreground">
            {activeIndex + 1} / {mockShorts.length}
          </span>

          <button
            type="button"
            data-ocid="shorts.pagination_next"
            disabled={activeIndex === mockShorts.length - 1}
            onClick={goDown}
            className="p-2.5 rounded-xl border border-border disabled:opacity-30 transition-all hover:bg-white/5 disabled:cursor-not-allowed"
          >
            <ChevronDown className="h-5 w-5 text-foreground" />
          </button>
        </div>
      </div>
    </div>
  );
}
