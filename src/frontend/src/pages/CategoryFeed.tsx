import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import type { LucideIcon } from "lucide-react";
import type { PostCategory } from "../backend.d";
import { PostCard } from "../components/PostCard";
import { useGetPostsByCategory } from "../hooks/useQueries";

interface CategoryFeedProps {
  category: PostCategory;
  title: string;
  icon: LucideIcon;
  emptyMessage: string;
  accentColor?: string; // oklch color string
  accentColorDim?: string;
}

// Gradient config per category type
const CATEGORY_THEMES: Record<
  string,
  { gradient: string; iconGlow: string; accentFg: string }
> = {
  news: {
    gradient:
      "linear-gradient(135deg, oklch(0.14 0.02 230) 0%, oklch(0.1 0.015 245) 50%, oklch(0.08 0.008 265) 100%)",
    iconGlow: "oklch(0.65 0.2 220)",
    accentFg: "oklch(0.72 0.18 215)",
  },
  marketing: {
    gradient:
      "linear-gradient(135deg, oklch(0.15 0.02 60) 0%, oklch(0.1 0.013 50) 50%, oklch(0.08 0.008 265) 100%)",
    iconGlow: "oklch(0.80 0.16 65)",
    accentFg: "oklch(0.82 0.16 65)",
  },
  business: {
    gradient:
      "linear-gradient(135deg, oklch(0.12 0.015 155) 0%, oklch(0.09 0.01 170) 50%, oklch(0.08 0.008 265) 100%)",
    iconGlow: "oklch(0.65 0.18 155)",
    accentFg: "oklch(0.7 0.18 155)",
  },
  government: {
    gradient:
      "linear-gradient(135deg, oklch(0.14 0.018 280) 0%, oklch(0.1 0.013 265) 50%, oklch(0.08 0.008 265) 100%)",
    iconGlow: "oklch(0.68 0.19 280)",
    accentFg: "oklch(0.72 0.18 278)",
  },
  default: {
    gradient:
      "linear-gradient(135deg, oklch(0.13 0.015 200) 0%, oklch(0.1 0.01 220) 50%, oklch(0.08 0.008 265) 100%)",
    iconGlow: "oklch(0.74 0.19 195)",
    accentFg: "oklch(0.78 0.19 195)",
  },
};

export function CategoryFeed({
  category,
  title,
  icon: Icon,
  emptyMessage,
}: CategoryFeedProps) {
  const { data: posts = [], isLoading } = useGetPostsByCategory(category);
  const navigate = useNavigate();

  const handleAuthorClick = (principal: string) => {
    navigate({ to: "/user/$principal", params: { principal } });
  };

  const scopeId = category.toString();
  const themeKey = title.toLowerCase();
  const theme = CATEGORY_THEMES[themeKey] ?? CATEGORY_THEMES.default;

  return (
    <div className="max-w-2xl mx-auto">
      {/* Category Hero Header */}
      <div
        className="relative px-6 pt-10 pb-8 mb-0 overflow-hidden"
        style={{ background: theme.gradient }}
      >
        {/* Radial glow behind icon */}
        <div
          className="absolute top-0 left-0 w-64 h-64 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          style={{
            background: `radial-gradient(circle, ${theme.iconGlow.replace(")", " / 0.15)")} 0%, transparent 70%)`,
          }}
        />
        <div className="relative flex items-end gap-4">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
            style={{
              background: `${theme.iconGlow.replace(")", " / 0.15)")}`,
              border: `1px solid ${theme.iconGlow.replace(")", " / 0.25)")}`,
              boxShadow: `0 0 20px ${theme.iconGlow.replace(")", " / 0.2)")}`,
            }}
          >
            <Icon className="h-7 w-7" style={{ color: theme.accentFg }} />
          </div>
          <div>
            <p
              className="text-xs font-semibold uppercase tracking-widest mb-1"
              style={{ color: theme.accentFg }}
            >
              ATLAs Channel
            </p>
            <h1
              className="font-display text-3xl font-bold tracking-tight"
              style={{ letterSpacing: "-0.03em" }}
            >
              {title}
            </h1>
          </div>
        </div>
        <div
          className="mt-5 flex items-center gap-2 text-sm"
          style={{ color: "oklch(0.55 0.014 258)" }}
        >
          <span
            style={{
              color: isLoading ? "oklch(0.5 0.014 255)" : theme.accentFg,
              fontWeight: 600,
            }}
          >
            {isLoading
              ? "Loading..."
              : `${posts.length} post${posts.length !== 1 ? "s" : ""}`}
          </span>
          <span>in this channel</span>
        </div>
        {/* Bottom fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-8 pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, oklch(0.08 0.006 265), transparent)",
          }}
        />
      </div>

      {/* Content */}
      <div className="px-4 py-6">
        {isLoading ? (
          <div data-ocid={`${scopeId}.loading_state`} className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded-2xl p-5 space-y-3"
                style={{
                  background: "oklch(0.12 0.009 265)",
                  border: "1px solid oklch(0.17 0.011 263)",
                }}
              >
                <div className="flex items-center gap-3">
                  <Skeleton
                    className="h-10 w-10 rounded-full"
                    style={{ background: "oklch(0.16 0.01 265)" }}
                  />
                  <div className="space-y-2">
                    <Skeleton
                      className="h-3 w-24"
                      style={{ background: "oklch(0.16 0.01 265)" }}
                    />
                    <Skeleton
                      className="h-2.5 w-16"
                      style={{ background: "oklch(0.14 0.009 265)" }}
                    />
                  </div>
                </div>
                <Skeleton
                  className="h-16 w-full"
                  style={{ background: "oklch(0.14 0.009 265)" }}
                />
              </div>
            ))}
          </div>
        ) : posts.length === 0 ? (
          <div
            data-ocid={`${scopeId}.empty_state`}
            className="text-center py-16 space-y-5 rounded-2xl"
            style={{
              background: "oklch(0.11 0.008 265)",
              border: "1px solid oklch(0.16 0.01 265)",
            }}
          >
            <div
              className="w-16 h-16 rounded-2xl mx-auto flex items-center justify-center"
              style={{
                background: `${theme.iconGlow.replace(")", " / 0.1)")}`,
                border: `1px solid ${theme.iconGlow.replace(")", " / 0.18)")}`,
              }}
            >
              <Icon className="h-7 w-7" style={{ color: theme.accentFg }} />
            </div>
            <div>
              <p className="font-semibold text-foreground mb-1">
                No {title.toLowerCase()} posts yet
              </p>
              <p className="text-sm" style={{ color: "oklch(0.52 0.016 255)" }}>
                {emptyMessage}
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {posts.map((post, i) => (
              <PostCard
                key={post.id.toString()}
                post={post}
                index={i + 1}
                onAuthorClick={handleAuthorClick}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
