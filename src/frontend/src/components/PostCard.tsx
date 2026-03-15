import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Clock, Heart, MessageCircle } from "lucide-react";
import React, { useState } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  type PostView,
  type UserProfileView,
  useAddComment,
  useGetComments,
  useLikePost,
} from "../hooks/useQueries";

interface PostCardProps {
  post: PostView;
  author?: UserProfileView | null;
  index: number;
  onAuthorClick?: (principal: string) => void;
}

function formatTime(timestamp: bigint): string {
  const ms = Number(timestamp / BigInt(1_000_000));
  const now = Date.now();
  const diff = now - ms;
  if (diff < 60_000) return "just now";
  if (diff < 3_600_000) return `${Math.floor(diff / 60_000)}m ago`;
  if (diff < 86_400_000) return `${Math.floor(diff / 3_600_000)}h ago`;
  return new Date(ms).toLocaleDateString();
}

export function PostCard({
  post,
  author,
  index,
  onAuthorClick,
}: PostCardProps) {
  const { identity } = useInternetIdentity();
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");
  const likeMutation = useLikePost();
  const addCommentMutation = useAddComment();
  const { data: comments = [] } = useGetComments(showComments ? post.id : null);

  const myPrincipal = identity?.getPrincipal().toString();
  const hasLiked = myPrincipal
    ? post.likes.some((p) => p.toString() === myPrincipal)
    : false;

  const avatarUrl = author?.avatar ? author.avatar.getDirectURL() : undefined;
  const initials = author?.displayName
    ? author.displayName.slice(0, 2).toUpperCase()
    : "?";

  const imageUrl = post.image ? post.image.getDirectURL() : undefined;

  const handleLike = () => {
    likeMutation.mutate({ postId: post.id, liked: hasLiked });
  };

  const handleComment = () => {
    if (!commentText.trim()) return;
    addCommentMutation.mutate(
      { content: commentText.trim(), post: post.id },
      { onSuccess: () => setCommentText("") },
    );
  };

  return (
    <article
      data-ocid={`feed.item.${index}`}
      className="card-gradient card-shadow card-hover border border-border rounded-2xl p-5 animate-fade-in group"
      style={{ borderColor: "oklch(0.20 0.013 263)" }}
    >
      {/* Header */}
      <div className="flex items-start gap-3 mb-4">
        <button
          type="button"
          onClick={() => onAuthorClick?.(post.author.toString())}
          className="shrink-0"
        >
          <Avatar
            className="h-10 w-10 avatar-ring-hover transition-all duration-200"
            style={{ boxShadow: "0 0 0 2px oklch(0.20 0.013 263)" }}
          >
            <AvatarImage src={avatarUrl} />
            <AvatarFallback
              className="text-primary font-semibold text-sm"
              style={{ background: "oklch(0.74 0.19 195 / 0.18)" }}
            >
              {initials}
            </AvatarFallback>
          </Avatar>
        </button>
        <div className="flex-1 min-w-0">
          <button
            type="button"
            onClick={() => onAuthorClick?.(post.author.toString())}
            className="text-left group/author"
          >
            <p className="font-semibold text-foreground text-sm leading-tight tracking-snug truncate group-hover/author:text-primary transition-colors duration-200">
              {author?.displayName ?? "Unknown"}
            </p>
            <p className="text-muted-foreground text-xs mt-0.5">
              @{author?.username ?? "unknown"}
            </p>
          </button>
        </div>
        <div className="flex items-center gap-1 text-muted-foreground text-xs shrink-0">
          <Clock className="h-3 w-3" />
          <span>{formatTime(post.createdAt)}</span>
        </div>
      </div>

      {/* Content */}
      <p className="text-foreground/90 text-sm leading-relaxed mb-4 whitespace-pre-wrap">
        {post.content}
      </p>

      {/* Image */}
      {imageUrl && (
        <div className="mb-4 rounded-xl overflow-hidden border border-border">
          <img
            src={imageUrl}
            alt="Post attachment"
            className="w-full max-h-96 object-cover transition-transform duration-300 hover:scale-[1.01]"
            loading="lazy"
          />
        </div>
      )}

      {/* Divider */}
      <div
        className="mb-2"
        style={{
          height: "1px",
          background:
            "linear-gradient(90deg, oklch(0.20 0.013 263 / 0) 0%, oklch(0.20 0.013 263) 30%, oklch(0.20 0.013 263) 70%, oklch(0.20 0.013 263 / 0) 100%)",
        }}
      />

      {/* Actions */}
      <div className="flex items-center gap-1 pt-1">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleLike}
          data-ocid={`feed.item.${index}.toggle`}
          disabled={!identity || likeMutation.isPending}
          className={`gap-1.5 h-8 px-3 rounded-xl text-xs font-medium transition-all duration-200 ${
            hasLiked
              ? "text-red-400 hover:text-red-400 bg-red-400/10 hover:bg-red-400/15"
              : "text-muted-foreground hover:text-foreground hover:bg-white/6"
          }`}
        >
          <Heart
            className={`h-4 w-4 transition-transform duration-200 ${hasLiked ? "fill-current scale-110" : "group-hover:scale-105"}`}
          />
          <span>{post.likes.length}</span>
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowComments(!showComments)}
          data-ocid={`feed.item.${index}.button`}
          className="gap-1.5 h-8 px-3 rounded-xl text-xs font-medium text-muted-foreground hover:text-primary hover:bg-primary/8 transition-all duration-200"
        >
          <MessageCircle className="h-4 w-4" />
          <span>{comments.length > 0 ? comments.length : "Reply"}</span>
        </Button>
      </div>

      {/* Comments */}
      {showComments && (
        <div
          className="mt-3 pt-3 space-y-3 animate-fade-in"
          style={{ borderTop: "1px solid oklch(0.20 0.013 263 / 0.6)" }}
        >
          {comments.map((c) => (
            <div key={c.id.toString()} className="text-sm flex gap-2">
              <span
                className="font-semibold text-xs"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.82 0.19 192) 0%, oklch(0.68 0.20 200) 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                @user
              </span>
              <span className="text-foreground/80">{c.content}</span>
            </div>
          ))}
          {identity && (
            <div className="flex gap-2">
              <Textarea
                placeholder="Write a comment..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                data-ocid={`feed.item.${index}.textarea`}
                className="min-h-0 h-9 py-2 text-sm resize-none rounded-xl"
                style={{
                  background: "oklch(0.14 0.009 265 / 0.6)",
                  borderColor: "oklch(0.20 0.013 263)",
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleComment();
                  }
                }}
              />
              <Button
                size="sm"
                onClick={handleComment}
                data-ocid={`feed.item.${index}.submit_button`}
                disabled={!commentText.trim() || addCommentMutation.isPending}
                className="h-9 px-3 rounded-xl text-primary-foreground font-semibold"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.80 0.19 195) 0%, oklch(0.68 0.20 200) 100%)",
                }}
              >
                Post
              </Button>
            </div>
          )}
        </div>
      )}
    </article>
  );
}
