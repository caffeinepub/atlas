import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Loader2, UserMinus, UserPlus } from "lucide-react";
import React from "react";
import { PostCard } from "../components/PostCard";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useFollowUser,
  useGetPostsByUser,
  useGetUser,
  useIsFollowing,
} from "../hooks/useQueries";

interface UserProfileProps {
  principal: string;
}

export function UserProfile({ principal }: UserProfileProps) {
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();
  const { data: user, isLoading: userLoading } = useGetUser(principal);
  const { data: posts = [], isLoading: postsLoading } =
    useGetPostsByUser(principal);
  const { data: isFollowing = false } = useIsFollowing(principal);
  const followMutation = useFollowUser();

  const myPrincipal = identity?.getPrincipal().toString();
  const isOwnProfile = myPrincipal === principal;

  const handleFollow = () => {
    followMutation.mutate({ principal, isFollowing });
  };

  const avatarUrl = user?.avatar ? user.avatar.getDirectURL() : undefined;

  if (userLoading) {
    return (
      <div
        data-ocid="user_profile.loading_state"
        className="max-w-2xl mx-auto px-4 py-6 space-y-4"
      >
        <div className="flex items-center gap-4">
          <Skeleton className="h-20 w-20 rounded-full bg-muted/50" />
          <div className="space-y-2">
            <Skeleton className="h-5 w-32 bg-muted/50" />
            <Skeleton className="h-3 w-24 bg-muted/50" />
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div
        data-ocid="user_profile.error_state"
        className="max-w-2xl mx-auto px-4 py-6 text-center py-16"
      >
        <p className="text-muted-foreground">User not found</p>
        <Button
          variant="ghost"
          onClick={() => navigate({ to: "/" })}
          className="mt-4"
        >
          Go Home
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <button
        type="button"
        onClick={() => navigate({ to: "/" })}
        data-ocid="user_profile.secondary_button"
        className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors text-sm"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>

      {/* Profile Card */}
      <div className="bg-card border border-border rounded-2xl p-6 mb-6 card-shadow">
        <div className="flex items-start justify-between mb-4">
          <Avatar className="h-20 w-20 ring-2 ring-primary/30">
            <AvatarImage src={avatarUrl} />
            <AvatarFallback className="bg-primary/20 text-primary font-bold text-xl">
              {user.displayName.slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          {!isOwnProfile && identity && (
            <Button
              onClick={handleFollow}
              data-ocid="user_profile.primary_button"
              disabled={followMutation.isPending}
              variant={isFollowing ? "outline" : "default"}
              size="sm"
              className={`gap-2 rounded-xl ${
                isFollowing
                  ? "border-border hover:border-destructive/40 hover:text-destructive hover:bg-destructive/5"
                  : "bg-primary text-primary-foreground hover:bg-primary/90 atlas-glow-sm"
              }`}
            >
              {followMutation.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : isFollowing ? (
                <>
                  <UserMinus className="h-4 w-4" /> Unfollow
                </>
              ) : (
                <>
                  <UserPlus className="h-4 w-4" /> Follow
                </>
              )}
            </Button>
          )}
        </div>

        <div className="mb-3">
          <h1 className="font-display font-bold text-xl text-foreground">
            {user.displayName}
          </h1>
          <p className="text-muted-foreground text-sm">@{user.username}</p>
        </div>

        {user.bio && (
          <p className="text-sm text-foreground/80 mb-4">{user.bio}</p>
        )}

        <div className="flex items-center gap-6">
          <div className="text-center">
            <p className="font-bold text-foreground">
              {Number(user.postCount)}
            </p>
            <p className="text-xs text-muted-foreground">Posts</p>
          </div>
          <div className="text-center">
            <p className="font-bold text-foreground">{user.followers.length}</p>
            <p className="text-xs text-muted-foreground">Followers</p>
          </div>
          <div className="text-center">
            <p className="font-bold text-foreground">{user.following.length}</p>
            <p className="text-xs text-muted-foreground">Following</p>
          </div>
        </div>
      </div>

      {/* Posts */}
      <h2 className="font-display font-semibold text-lg mb-4">Posts</h2>
      {postsLoading ? (
        <div data-ocid="user_profile.loading_state" className="space-y-4">
          {[1, 2].map((i) => (
            <div
              key={i}
              className="bg-card border border-border rounded-2xl p-5 space-y-3"
            >
              <Skeleton className="h-16 w-full bg-muted/50" />
            </div>
          ))}
        </div>
      ) : posts.length === 0 ? (
        <div
          data-ocid="user_profile.posts.empty_state"
          className="text-center py-12 text-muted-foreground text-sm"
        >
          No posts yet
        </div>
      ) : (
        <div className="space-y-4">
          {posts.map((post, i) => (
            <PostCard
              key={post.id.toString()}
              post={post}
              author={user}
              index={i + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}
