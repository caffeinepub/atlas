import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ExternalBlob } from "../backend";
import type {
  CommentView,
  ConversationView,
  CreatePostInput,
  CreateUserInput,
  Message,
  NotificationView,
  PostCategory,
  PostView,
  UserProfileView,
} from "../backend.d";
import { useActor } from "./useActor";
import { useInternetIdentity } from "./useInternetIdentity";

export type {
  PostView,
  UserProfileView,
  NotificationView,
  CommentView,
  CreatePostInput,
  CreateUserInput,
  ConversationView,
  Message,
};

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfileView | null>({
    queryKey: ["currentUserProfile"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useGetFeed() {
  const { actor, isFetching } = useActor();
  return useQuery<PostView[]>({
    queryKey: ["feed"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getFeed();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetNotifications() {
  const { actor, isFetching } = useActor();
  return useQuery<NotificationView[]>({
    queryKey: ["notifications"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getNotifications();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30000,
  });
}

export function useGetUser(principal: string | null) {
  const { actor, isFetching } = useActor();
  return useQuery<UserProfileView | null>({
    queryKey: ["user", principal],
    queryFn: async () => {
      if (!actor || !principal) return null;
      try {
        const { Principal: P } = await import("@icp-sdk/core/principal");
        return actor.getUserProfile(P.fromText(principal));
      } catch {
        return null;
      }
    },
    enabled: !!actor && !isFetching && !!principal,
  });
}

export function useGetPostsByUser(principal: string | null) {
  const { actor, isFetching } = useActor();
  return useQuery<PostView[]>({
    queryKey: ["userPosts", principal],
    queryFn: async () => {
      if (!actor || !principal) return [];
      try {
        const { Principal } = await import("@icp-sdk/core/principal");
        return actor.getPostsByUser(Principal.fromText(principal));
      } catch {
        return [];
      }
    },
    enabled: !!actor && !isFetching && !!principal,
  });
}

export function useGetComments(postId: bigint | null) {
  const { actor, isFetching } = useActor();
  return useQuery<CommentView[]>({
    queryKey: ["comments", postId?.toString()],
    queryFn: async () => {
      if (!actor || postId === null) return [];
      return actor.getComments(postId);
    },
    enabled: !!actor && !isFetching && postId !== null,
  });
}

export function useSearchUsers(query: string) {
  const { actor, isFetching } = useActor();
  return useQuery<UserProfileView[]>({
    queryKey: ["searchUsers", query],
    queryFn: async () => {
      if (!actor || !query.trim()) return [];
      return actor.searchUsers(query.trim());
    },
    enabled: !!actor && !isFetching && query.trim().length > 0,
  });
}

export function useIsFollowing(targetPrincipal: string | null) {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  return useQuery<boolean>({
    queryKey: ["isFollowing", targetPrincipal],
    queryFn: async () => {
      if (!actor || !targetPrincipal || !identity) return false;
      try {
        const { Principal } = await import("@icp-sdk/core/principal");
        return actor.isFollowing(
          identity.getPrincipal(),
          Principal.fromText(targetPrincipal),
        );
      } catch {
        return false;
      }
    },
    enabled: !!actor && !isFetching && !!targetPrincipal && !!identity,
  });
}

export function useGetConversations() {
  const { actor, isFetching } = useActor();
  return useQuery<ConversationView[]>({
    queryKey: ["conversations"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getConversations();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 10000,
  });
}

export function useGetMessages(conversationId: bigint | null) {
  const { actor, isFetching } = useActor();
  return useQuery<Message[]>({
    queryKey: ["messages", conversationId?.toString()],
    queryFn: async () => {
      if (!actor || conversationId === null) return [];
      return actor.getMessages(conversationId);
    },
    enabled: !!actor && !isFetching && conversationId !== null,
    refetchInterval: 5000,
  });
}

export function useGetPostsByCategory(category: PostCategory | null) {
  const { actor, isFetching } = useActor();
  return useQuery<PostView[]>({
    queryKey: ["postsByCategory", category],
    queryFn: async () => {
      if (!actor || !category) return [];
      return actor.getPostsByCategory(category);
    },
    enabled: !!actor && !isFetching && !!category,
  });
}

export function useCreatePost() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: CreatePostInput) => {
      if (!actor) throw new Error("Not authenticated");
      // eslint-disable-next-line
      return actor.createPost(input as any);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["feed"] });
      queryClient.invalidateQueries({ queryKey: ["userPosts"] });
      queryClient.invalidateQueries({ queryKey: ["currentUserProfile"] });
      queryClient.invalidateQueries({ queryKey: ["postsByCategory"] });
    },
  });
}

export function useSendMessage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      recipient,
      content,
    }: { recipient: string; content: string }) => {
      if (!actor) throw new Error("Not authenticated");
      const { Principal } = await import("@icp-sdk/core/principal");
      return actor.sendMessage(Principal.fromText(recipient), content);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["conversations"] });
      queryClient.invalidateQueries({ queryKey: ["messages"] });
    },
  });
}

export function useLikePost() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      postId,
      liked,
    }: { postId: bigint; liked: boolean }) => {
      if (!actor) throw new Error("Not authenticated");
      if (liked) {
        return actor.unlikePost(postId);
      }
      return actor.likePost(postId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["feed"] });
      queryClient.invalidateQueries({ queryKey: ["userPosts"] });
    },
  });
}

export function useAddComment() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      content,
      post,
    }: { content: string; post: bigint }) => {
      if (!actor) throw new Error("Not authenticated");
      return actor.addComment({ content, post });
    },
    onSuccess: (_, vars) => {
      queryClient.invalidateQueries({
        queryKey: ["comments", vars.post.toString()],
      });
    },
  });
}

export function useFollowUser() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      principal,
      isFollowing,
    }: { principal: string; isFollowing: boolean }) => {
      if (!actor) throw new Error("Not authenticated");
      const { Principal } = await import("@icp-sdk/core/principal");
      const p = Principal.fromText(principal);
      if (isFollowing) {
        return actor.unfollow(p);
      }
      return actor.follow(p);
    },
    onSuccess: (_, vars) => {
      queryClient.invalidateQueries({
        queryKey: ["isFollowing", vars.principal],
      });
      queryClient.invalidateQueries({ queryKey: ["user", vars.principal] });
    },
  });
}

export function useSaveProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: CreateUserInput) => {
      if (!actor) throw new Error("Not authenticated");
      // eslint-disable-next-line
      return actor.saveCallerUserProfile(input as any);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["currentUserProfile"] });
    },
  });
}

export function useMarkNotificationRead() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (notificationId: bigint) => {
      if (!actor) throw new Error("Not authenticated");
      return actor.markNotificationAsRead(notificationId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });
}
