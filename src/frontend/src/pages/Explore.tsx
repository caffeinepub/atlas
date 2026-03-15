import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import {
  Briefcase,
  Building2,
  FlameIcon,
  Globe,
  Newspaper,
  Radio,
  Search,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";
import { useState } from "react";
import { PostCard } from "../components/PostCard";
import { useGetFeed, useSearchUsers } from "../hooks/useQueries";

const CATEGORIES = [
  { label: "All", icon: Star, value: "" },
  { label: "Trending", icon: FlameIcon, value: "trending" },
  { label: "News", icon: Newspaper, value: "news" },
  { label: "Business", icon: Briefcase, value: "business" },
  { label: "Government", icon: Building2, value: "government" },
  { label: "Marketing", icon: Radio, value: "marketing" },
  { label: "Global", icon: Globe, value: "global" },
];

export function Explore() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("");
  const { data: users = [], isLoading: searchLoading } = useSearchUsers(query);
  const { data: trendingPosts = [], isLoading: postsLoading } = useGetFeed();
  const navigate = useNavigate();

  const handleUserClick = (principal: string) => {
    navigate({ to: "/user/$principal", params: { principal } });
  };

  const featuredPost = trendingPosts[0];
  const remainingPosts = trendingPosts.slice(1, 10);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1
          className="font-display text-3xl font-bold tracking-tight mb-1"
          style={{ letterSpacing: "-0.03em" }}
        >
          Explore
        </h1>
        <p className="text-sm" style={{ color: "oklch(0.52 0.016 255)" }}>
          Discover what's happening on ATLAs
        </p>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search
          className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4"
          style={{ color: "oklch(0.5 0.014 255)" }}
        />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search users by @username..."
          data-ocid="explore.search_input"
          className="pl-11 rounded-2xl h-12 text-sm"
          style={{
            background: "oklch(0.13 0.009 265 / 0.8)",
            border: "1px solid oklch(0.2 0.013 263)",
            backdropFilter: "blur(8px)",
          }}
        />
      </div>

      {/* Category filter pills */}
      {!query.trim() && (
        <div className="flex gap-2 flex-wrap mb-8">
          {CATEGORIES.map(({ label, icon: Icon, value }) => {
            const isActive = activeCategory === value;
            return (
              <button
                type="button"
                key={value}
                data-ocid={`explore.${label.toLowerCase()}.tab`}
                onClick={() => setActiveCategory(value)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200"
                style={{
                  background: isActive
                    ? "linear-gradient(135deg, oklch(0.78 0.19 195) 0%, oklch(0.65 0.21 200) 100%)"
                    : "oklch(0.13 0.009 265)",
                  color: isActive
                    ? "oklch(0.07 0.01 200)"
                    : "oklch(0.68 0.012 258)",
                  border: isActive
                    ? "1px solid transparent"
                    : "1px solid oklch(0.2 0.013 263)",
                  boxShadow: isActive
                    ? "0 0 16px oklch(0.74 0.19 195 / 0.3)"
                    : "none",
                }}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </button>
            );
          })}
        </div>
      )}

      {/* Search Results */}
      {query.trim() ? (
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Users
              className="h-4 w-4"
              style={{ color: "oklch(0.52 0.016 255)" }}
            />
            <span className="section-label">Users</span>
          </div>
          {searchLoading ? (
            <div data-ocid="explore.loading_state" className="space-y-2">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-4 rounded-2xl"
                  style={{
                    background: "oklch(0.12 0.009 265)",
                    border: "1px solid oklch(0.17 0.011 263)",
                  }}
                >
                  <Skeleton
                    className="h-11 w-11 rounded-full"
                    style={{ background: "oklch(0.16 0.01 265)" }}
                  />
                  <div className="space-y-2">
                    <Skeleton
                      className="h-3 w-28"
                      style={{ background: "oklch(0.16 0.01 265)" }}
                    />
                    <Skeleton
                      className="h-2.5 w-20"
                      style={{ background: "oklch(0.14 0.009 265)" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : users.length === 0 ? (
            <div
              data-ocid="explore.empty_state"
              className="text-center py-10 rounded-2xl"
              style={{
                background: "oklch(0.11 0.008 265)",
                border: "1px solid oklch(0.16 0.01 265)",
              }}
            >
              <p className="text-sm" style={{ color: "oklch(0.52 0.016 255)" }}>
                No users found for &ldquo;{query}&rdquo;
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {users.map((user, i) => (
                <button
                  type="button"
                  key={user.id.toString()}
                  onClick={() => handleUserClick(user.id.toString())}
                  data-ocid={`explore.item.${i + 1}`}
                  className="w-full flex items-center gap-4 p-4 rounded-2xl text-left transition-all duration-200 group"
                  style={{
                    background: "oklch(0.12 0.009 265)",
                    border: "1px solid oklch(0.18 0.011 263)",
                  }}
                >
                  <Avatar className="h-11 w-11 shrink-0">
                    <AvatarImage src={user.avatar?.getDirectURL()} />
                    <AvatarFallback
                      className="font-semibold text-sm"
                      style={{
                        background:
                          "linear-gradient(135deg, oklch(0.74 0.19 195 / 0.18) 0%, oklch(0.74 0.19 195 / 0.08) 100%)",
                        color: "oklch(0.78 0.19 195)",
                      }}
                    >
                      {user.displayName.slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p
                      className="font-semibold text-sm truncate"
                      style={{ letterSpacing: "-0.01em" }}
                    >
                      {user.displayName}
                    </p>
                    <p
                      className="text-xs mt-0.5"
                      style={{ color: "oklch(0.52 0.016 255)" }}
                    >
                      @{user.username}
                    </p>
                  </div>
                  <div
                    className="text-xs shrink-0"
                    style={{ color: "oklch(0.52 0.016 255)" }}
                  >
                    <span
                      className="font-semibold"
                      style={{ color: "oklch(0.78 0.19 195)" }}
                    >
                      {user.followers.length}
                    </span>{" "}
                    followers
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div>
          {/* Featured trending post */}
          {!postsLoading && featuredPost && (
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp
                  className="h-4 w-4"
                  style={{ color: "oklch(0.78 0.19 195)" }}
                />
                <span className="section-label">Featured</span>
              </div>
              <div
                className="rounded-2xl overflow-hidden p-0.5"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.74 0.19 195 / 0.3) 0%, oklch(0.80 0.16 65 / 0.2) 100%)",
                }}
              >
                <div
                  className="rounded-[14px] overflow-hidden"
                  style={{ background: "oklch(0.1 0.008 265)" }}
                >
                  <PostCard
                    post={featuredPost}
                    index={1}
                    onAuthorClick={handleUserClick}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Trending grid */}
          <div className="flex items-center gap-2 mb-4">
            <FlameIcon
              className="h-4 w-4"
              style={{ color: "oklch(0.80 0.16 65)" }}
            />
            <span className="section-label">Trending</span>
          </div>

          {postsLoading ? (
            <div data-ocid="explore.posts.loading_state" className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="rounded-2xl p-5"
                  style={{
                    background: "oklch(0.12 0.009 265)",
                    border: "1px solid oklch(0.17 0.011 263)",
                  }}
                >
                  <Skeleton
                    className="h-16 w-full"
                    style={{ background: "oklch(0.16 0.01 265)" }}
                  />
                </div>
              ))}
            </div>
          ) : remainingPosts.length === 0 && !featuredPost ? (
            <div
              data-ocid="explore.trending.empty_state"
              className="text-center py-12 rounded-2xl"
              style={{
                background: "oklch(0.11 0.008 265)",
                border: "1px solid oklch(0.16 0.01 265)",
              }}
            >
              <FlameIcon
                className="h-7 w-7 mx-auto mb-3"
                style={{ color: "oklch(0.8 0.16 65 / 0.4)" }}
              />
              <p className="font-semibold mb-1">Nothing trending yet</p>
              <p className="text-sm" style={{ color: "oklch(0.52 0.016 255)" }}>
                Be the first to post!
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {remainingPosts.map((post, i) => (
                <PostCard
                  key={post.id.toString()}
                  post={post}
                  index={i + 2}
                  onAuthorClick={handleUserClick}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
