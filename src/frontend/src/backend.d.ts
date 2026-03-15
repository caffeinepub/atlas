import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export type Time = bigint;
export interface AddCommentInput {
    content: string;
    post: bigint;
}
export interface CreateUserInput {
    bio: string;
    username: string;
    displayName: string;
    avatar?: ExternalBlob;
}
export interface PostView {
    id: bigint;
    content: string;
    createdAt: Time;
    author: Principal;
    likes: Array<Principal>;
    category: PostCategory;
    image?: ExternalBlob;
}
export interface ConversationView {
    id: bigint;
    participants: [Principal, Principal];
    messages: Array<Message>;
}
export interface CreatePostInput {
    content: string;
    category: PostCategory;
    image?: ExternalBlob;
}
export interface CommentView {
    id: bigint;
    content: string;
    createdAt: Time;
    post: bigint;
    author: Principal;
}
export interface NotificationView {
    id: bigint;
    notificationType: Variant_like_post_comment_follow;
    createdAt: Time;
    read: boolean;
    targetPost?: bigint;
    fromUser: Principal;
}
export interface UserProfileView {
    id: Principal;
    bio: string;
    postCount: bigint;
    username: string;
    displayName: string;
    createdAt: Time;
    followers: Array<Principal>;
    following: Array<Principal>;
    avatar?: ExternalBlob;
}
export interface Message {
    id: bigint;
    content: string;
    createdAt: Time;
    recipient: Principal;
    sender: Principal;
}
export enum PostCategory {
    video = "video",
    marketing = "marketing",
    news = "news",
    business = "business",
    general = "general",
    government = "government"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export enum Variant_like_post_comment_follow {
    like = "like",
    post = "post",
    comment = "comment",
    follow = "follow"
}
export interface backendInterface {
    addComment(input: AddCommentInput): Promise<bigint>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createPost(input: CreatePostInput): Promise<bigint>;
    createUser(input: CreateUserInput): Promise<void>;
    follow(targetUser: Principal): Promise<void>;
    getCallerUserProfile(): Promise<UserProfileView | null>;
    getCallerUserRole(): Promise<UserRole>;
    getComments(postId: bigint): Promise<Array<CommentView>>;
    getConversations(): Promise<Array<ConversationView>>;
    getFeed(): Promise<Array<PostView>>;
    getFollowers(user: Principal): Promise<Array<Principal>>;
    getFollowing(user: Principal): Promise<Array<Principal>>;
    getMessages(conversationId: bigint): Promise<Array<Message>>;
    getNotifications(): Promise<Array<NotificationView>>;
    getPost(postId: bigint): Promise<PostView>;
    getPostsByCategory(category: PostCategory): Promise<Array<PostView>>;
    getPostsByUser(user: Principal): Promise<Array<PostView>>;
    getUser(user: Principal): Promise<UserProfileView>;
    getUserProfile(user: Principal): Promise<UserProfileView | null>;
    hasLiked(postId: bigint, user: Principal): Promise<boolean>;
    isCallerAdmin(): Promise<boolean>;
    isFollowing(currentUser: Principal, targetUser: Principal): Promise<boolean>;
    likePost(postId: bigint): Promise<void>;
    markNotificationAsRead(notificationId: bigint): Promise<boolean>;
    saveCallerUserProfile(profile: CreateUserInput): Promise<void>;
    searchUsers(usernamePrefix: string): Promise<Array<UserProfileView>>;
    sendMessage(recipient: Principal, content: string): Promise<bigint>;
    unfollow(targetUser: Principal): Promise<void>;
    unlikePost(postId: bigint): Promise<void>;
}
