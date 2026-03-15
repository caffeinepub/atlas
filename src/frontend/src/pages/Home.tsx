import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import { Pencil } from "lucide-react";
import React from "react";
import { PostCard } from "../components/PostCard";
import { useGetFeed } from "../hooks/useQueries";

interface HomeProps {
  onCreatePost: () => void;
}

export function Home({ onCreatePost }: HomeProps) {
  const { data: posts = [], isLoading } = useGetFeed();
  const navigate = useNavigate();

  const handleAuthorClick = (principal: string) => {
    navigate({ to: "/user/$principal", params: { principal } });
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1
          className="font-display text-3xl font-bold text-foreground"
          style={{ letterSpacing: "-0.03em" }}
        >
          Home
        </h1>
        <Button
          onClick={onCreatePost}
          data-ocid="home.post.open_modal_button"
          size="sm"
          className="gap-2 text-primary-foreground rounded-xl md:hidden btn-gradient"
        >
          <Pencil className="h-4 w-4" />
          Post
        </Button>
      </div>

      {isLoading ? (
        <div data-ocid="home.loading_state" className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="card-gradient border border-border rounded-2xl p-5 space-y-3"
              style={{ borderColor: "oklch(0.20 0.013 263)" }}
            >
              <div className="flex items-center gap-3">
                <Skeleton className="h-10 w-10 rounded-full bg-muted/30" />
                <div className="space-y-2">
                  <Skeleton className="h-3 w-24 bg-muted/30" />
                  <Skeleton className="h-2 w-16 bg-muted/30" />
                </div>
              </div>
              <Skeleton className="h-16 w-full bg-muted/30" />
            </div>
          ))}
        </div>
      ) : posts.length === 0 ? (
        <div
          data-ocid="home.empty_state"
          className="text-center py-20 space-y-5"
        >
          <div
            className="w-16 h-16 rounded-2xl mx-auto flex items-center justify-center"
            style={{
              background: "oklch(0.74 0.19 195 / 0.1)",
              border: "1px solid oklch(0.74 0.19 195 / 0.2)",
              boxShadow: "0 0 24px oklch(0.74 0.19 195 / 0.1)",
            }}
          >
            <Pencil className="h-7 w-7 text-primary" />
          </div>
          <div>
            <p
              className="font-display font-semibold text-foreground mb-1"
              style={{ letterSpacing: "-0.02em" }}
            >
              No posts yet
            </p>
            <p className="text-muted-foreground text-sm">
              Be the first to share something
            </p>
          </div>
          <button
            type="button"
            onClick={onCreatePost}
            data-ocid="home.empty.primary_button"
            className="btn-gradient text-primary-foreground rounded-xl px-6 h-10 font-semibold text-sm"
          >
            Create your first post
          </button>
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
  );
}
