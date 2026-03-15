import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import { Eye, Play, Video } from "lucide-react";
import { PostCategory } from "../backend.d";
import { PostCard } from "../components/PostCard";
import { useGetPostsByCategory } from "../hooks/useQueries";

export function Videos() {
  const { data: posts = [], isLoading } = useGetPostsByCategory(
    PostCategory.video,
  );
  const navigate = useNavigate();

  const handleAuthorClick = (principal: string) => {
    navigate({ to: "/user/$principal", params: { principal } });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Page header */}
      <div className="flex items-center gap-4 mb-8">
        <div
          className="w-11 h-11 rounded-2xl flex items-center justify-center"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.74 0.19 195 / 0.15) 0%, oklch(0.74 0.19 195 / 0.06) 100%)",
            border: "1px solid oklch(0.74 0.19 195 / 0.2)",
          }}
        >
          <Video
            className="h-5 w-5"
            style={{ color: "oklch(0.78 0.19 195)" }}
          />
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight">
            Videos
          </h1>
          <p className="text-sm" style={{ color: "oklch(0.52 0.016 255)" }}>
            {isLoading
              ? "Loading..."
              : `${posts.length} video${posts.length !== 1 ? "s" : ""}`}
          </p>
        </div>
      </div>

      {isLoading ? (
        <div
          data-ocid="videos.loading_state"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="space-y-3">
              <Skeleton
                className="aspect-video rounded-2xl"
                style={{ background: "oklch(0.13 0.009 265)" }}
              />
              <Skeleton
                className="h-3 w-3/4"
                style={{ background: "oklch(0.13 0.009 265)" }}
              />
              <Skeleton
                className="h-2.5 w-1/2"
                style={{ background: "oklch(0.11 0.008 265)" }}
              />
            </div>
          ))}
        </div>
      ) : posts.length === 0 ? (
        <div
          data-ocid="videos.empty_state"
          className="flex flex-col items-center justify-center py-28 gap-5"
        >
          <div
            className="w-20 h-20 rounded-3xl flex items-center justify-center"
            style={{
              background: "oklch(0.74 0.19 195 / 0.07)",
              border: "1px solid oklch(0.74 0.19 195 / 0.15)",
            }}
          >
            <Video
              className="h-9 w-9"
              style={{ color: "oklch(0.74 0.19 195 / 0.6)" }}
            />
          </div>
          <div className="text-center">
            <p className="font-semibold text-foreground mb-1">No videos yet</p>
            <p className="text-sm" style={{ color: "oklch(0.52 0.016 255)" }}>
              Be the first to share a video post
            </p>
          </div>
        </div>
      ) : (
        <>
          {/* Video grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
            {posts.map((post, i) => (
              <div
                key={post.id.toString()}
                data-ocid={`videos.item.${i + 1}`}
                className="group cursor-pointer"
              >
                {/* Thumbnail */}
                <div
                  className="relative aspect-video rounded-2xl overflow-hidden mb-3 card-hover"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.12 0.009 265) 0%, oklch(0.09 0.007 268) 100%)",
                    border: "1px solid oklch(0.18 0.011 263)",
                  }}
                >
                  {post.image ? (
                    <img
                      src={post.image.getDirectURL()}
                      alt={post.content}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <div
                        className="w-14 h-14 rounded-full flex items-center justify-center"
                        style={{
                          background: "oklch(0.74 0.19 195 / 0.15)",
                          border: "1px solid oklch(0.74 0.19 195 / 0.25)",
                        }}
                      >
                        <Play
                          className="h-6 w-6 fill-current ml-0.5"
                          style={{ color: "oklch(0.78 0.19 195)" }}
                        />
                      </div>
                    </div>
                  )}
                  {/* Hover overlay with glowing play button */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center transition-transform duration-200 group-hover:scale-105"
                      style={{
                        background: "oklch(0.74 0.19 195 / 0.9)",
                        boxShadow:
                          "0 0 30px oklch(0.74 0.19 195 / 0.6), 0 0 60px oklch(0.74 0.19 195 / 0.25)",
                      }}
                    >
                      <Play
                        className="h-7 w-7 fill-current ml-0.5"
                        style={{ color: "oklch(0.07 0.01 200)" }}
                      />
                    </div>
                  </div>
                  {/* Duration badge */}
                  <div
                    className="absolute bottom-2 right-2 px-2 py-0.5 rounded-md text-xs font-semibold"
                    style={{
                      background: "oklch(0 0 0 / 0.7)",
                      color: "#fff",
                      backdropFilter: "blur(4px)",
                    }}
                  >
                    0:00
                  </div>
                </div>
                {/* Video info */}
                <div className="px-1">
                  <p
                    className="text-sm font-semibold line-clamp-2 mb-1.5"
                    style={{ letterSpacing: "-0.01em" }}
                  >
                    {post.content || "Untitled Video"}
                  </p>
                  <div
                    className="flex items-center gap-3"
                    style={{ color: "oklch(0.48 0.014 255)" }}
                  >
                    <span className="flex items-center gap-1 text-xs">
                      <Eye className="h-3.5 w-3.5" />
                      {Math.floor(Math.random() * 9000 + 1000).toLocaleString()}{" "}
                      views
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Full post list */}
          <div
            className="pt-8"
            style={{ borderTop: "1px solid oklch(0.16 0.01 265)" }}
          >
            <h2 className="font-display text-lg font-semibold mb-5">
              All Video Posts
            </h2>
            <div className="space-y-4">
              {posts.map((post, i) => (
                <PostCard
                  key={`list-${post.id}`}
                  post={post}
                  index={i + 1}
                  onAuthorClick={handleAuthorClick}
                />
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
