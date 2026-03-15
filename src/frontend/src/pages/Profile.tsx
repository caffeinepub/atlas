import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Camera, Edit, Grid, Heart, Loader2 } from "lucide-react";
import type React from "react";
import { useState } from "react";
import { toast } from "sonner";
import { ExternalBlob } from "../backend";
import { PostCard } from "../components/PostCard";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useGetCallerUserProfile,
  useGetPostsByUser,
  useSaveProfile,
} from "../hooks/useQueries";

export function Profile() {
  const { identity } = useInternetIdentity();
  const { data: profile, isLoading } = useGetCallerUserProfile();
  const myPrincipal = identity?.getPrincipal().toString() ?? null;
  const { data: posts = [] } = useGetPostsByUser(myPrincipal);
  const saveProfile = useSaveProfile();

  const [editName, setEditName] = useState("");
  const [editUsername, setEditUsername] = useState("");
  const [editBio, setEditBio] = useState("");
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);

  const openEdit = () => {
    setEditName(profile?.displayName ?? "");
    setEditUsername(profile?.username ?? "");
    setEditBio(profile?.bio ?? "");
    setAvatarPreview(null);
    setAvatarFile(null);
    setSheetOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editName.trim() || !editUsername.trim()) return;
    try {
      let avatar: ExternalBlob | undefined;
      if (avatarFile) {
        const bytes = new Uint8Array(await avatarFile.arrayBuffer());
        avatar = ExternalBlob.fromBytes(bytes);
      } else if (profile?.avatar) {
        avatar = profile.avatar as unknown as ExternalBlob;
      }
      await saveProfile.mutateAsync({
        displayName: editName.trim(),
        username: editUsername.trim().toLowerCase(),
        bio: editBio.trim(),
        avatar,
      });
      toast.success("Profile updated!");
      setSheetOpen(false);
    } catch {
      toast.error("Failed to update profile.");
    }
  };

  const avatarUrl = profile?.avatar ? profile.avatar.getDirectURL() : undefined;

  if (isLoading) {
    return (
      <div data-ocid="profile.loading_state" className="max-w-3xl mx-auto">
        <Skeleton
          className="h-48 w-full"
          style={{ background: "oklch(0.12 0.009 265)" }}
        />
        <div className="px-6 -mt-10 pb-6">
          <Skeleton
            className="h-20 w-20 rounded-full"
            style={{ background: "oklch(0.16 0.01 265)" }}
          />
          <div className="mt-4 space-y-2">
            <Skeleton
              className="h-5 w-40"
              style={{ background: "oklch(0.14 0.009 265)" }}
            />
            <Skeleton
              className="h-3 w-28"
              style={{ background: "oklch(0.12 0.008 265)" }}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Hero Banner */}
      <div
        className="relative h-44 md:h-56 overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.12 0.015 220) 0%, oklch(0.09 0.012 250) 40%, oklch(0.1 0.009 280) 100%)",
        }}
      >
        {/* Decorative elements */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(ellipse 60% 80% at 80% 50%, oklch(0.74 0.19 195 / 0.1) 0%, transparent 60%),
              radial-gradient(ellipse 40% 60% at 10% 80%, oklch(0.80 0.16 65 / 0.07) 0%, transparent 50%)`,
          }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-16"
          style={{
            background:
              "linear-gradient(to top, oklch(0.08 0.006 265), transparent)",
          }}
        />
      </div>

      {/* Profile section */}
      <div
        className="px-4 md:px-8 pb-6"
        style={{ background: "oklch(0.08 0.006 265)" }}
      >
        {/* Avatar + edit */}
        <div className="flex items-end justify-between -mt-12 mb-4">
          <div className="relative">
            <Avatar
              className="h-24 w-24 md:h-28 md:w-28"
              style={{
                border: "3px solid oklch(0.08 0.006 265)",
                boxShadow:
                  "0 0 0 2px oklch(0.74 0.19 195 / 0.4), 0 0 24px oklch(0.74 0.19 195 / 0.2)",
              }}
            >
              <AvatarImage src={avatarUrl} />
              <AvatarFallback
                className="font-bold text-2xl"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.74 0.19 195) 0%, oklch(0.62 0.2 220) 100%)",
                  color: "oklch(0.07 0.01 200)",
                }}
              >
                {profile?.displayName?.slice(0, 2).toUpperCase() ?? "?"}
              </AvatarFallback>
            </Avatar>
          </div>
          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button
                onClick={openEdit}
                data-ocid="profile.edit_button"
                variant="outline"
                size="sm"
                className="gap-2 rounded-xl h-9 px-4 font-medium"
                style={{
                  background: "oklch(0.13 0.009 265)",
                  border: "1px solid oklch(0.24 0.013 263)",
                  color: "oklch(0.88 0.008 255)",
                }}
              >
                <Edit className="h-3.5 w-3.5" />
                Edit Profile
              </Button>
            </SheetTrigger>
            <SheetContent
              data-ocid="profile.sheet"
              className="border-l"
              style={{
                background: "oklch(0.1 0.008 263)",
                borderColor: "oklch(0.18 0.011 263)",
                width: "min(100vw, 28rem)",
              }}
            >
              <SheetHeader>
                <SheetTitle className="font-display">Edit Profile</SheetTitle>
              </SheetHeader>
              <form onSubmit={handleSave} className="mt-6 space-y-5">
                <div className="flex flex-col items-center gap-2">
                  <label className="relative cursor-pointer">
                    <Avatar
                      className="h-20 w-20"
                      style={{
                        boxShadow: "0 0 0 2px oklch(0.74 0.19 195 / 0.35)",
                      }}
                    >
                      <AvatarImage src={avatarPreview ?? avatarUrl} />
                      <AvatarFallback
                        style={{
                          background:
                            "linear-gradient(135deg, oklch(0.74 0.19 195) 0%, oklch(0.62 0.2 220) 100%)",
                          color: "oklch(0.07 0.01 200)",
                        }}
                        className="font-bold text-xl"
                      >
                        {editName.slice(0, 2).toUpperCase() || "?"}
                      </AvatarFallback>
                    </Avatar>
                    <div
                      className="absolute bottom-0 right-0 w-6 h-6 rounded-full flex items-center justify-center"
                      style={{
                        background: "oklch(0.74 0.19 195)",
                        border: "2px solid oklch(0.1 0.008 263)",
                      }}
                    >
                      <Camera
                        className="h-3 w-3"
                        style={{ color: "oklch(0.07 0.01 200)" }}
                      />
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) {
                          setAvatarFile(f);
                          setAvatarPreview(URL.createObjectURL(f));
                        }
                      }}
                    />
                  </label>
                  <p
                    className="text-xs"
                    style={{ color: "oklch(0.52 0.016 255)" }}
                  >
                    Click to change photo
                  </p>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm">Display Name</Label>
                  <Input
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    data-ocid="profile.edit.input"
                    className="rounded-xl"
                    style={{
                      background: "oklch(0.13 0.009 265)",
                      border: "1px solid oklch(0.22 0.013 263)",
                    }}
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm">Username</Label>
                  <div className="relative">
                    <span
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-sm"
                      style={{ color: "oklch(0.52 0.016 255)" }}
                    >
                      @
                    </span>
                    <Input
                      value={editUsername}
                      onChange={(e) =>
                        setEditUsername(
                          e.target.value.replace(/[^a-zA-Z0-9_]/g, ""),
                        )
                      }
                      data-ocid="profile.edit.search_input"
                      className="pl-7 rounded-xl"
                      style={{
                        background: "oklch(0.13 0.009 265)",
                        border: "1px solid oklch(0.22 0.013 263)",
                      }}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-sm">Bio</Label>
                  <Textarea
                    value={editBio}
                    onChange={(e) => setEditBio(e.target.value)}
                    data-ocid="profile.edit.textarea"
                    className="resize-none rounded-xl min-h-[80px] text-sm"
                    style={{
                      background: "oklch(0.13 0.009 265)",
                      border: "1px solid oklch(0.22 0.013 263)",
                    }}
                    maxLength={160}
                  />
                </div>
                <div className="flex gap-2 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setSheetOpen(false)}
                    data-ocid="profile.edit.cancel_button"
                    className="flex-1 rounded-xl"
                    style={{
                      background: "transparent",
                      border: "1px solid oklch(0.22 0.013 263)",
                    }}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    data-ocid="profile.edit.save_button"
                    disabled={
                      !editName.trim() ||
                      !editUsername.trim() ||
                      saveProfile.isPending
                    }
                    className="flex-1 rounded-xl btn-gradient border-0 text-primary-foreground"
                  >
                    {saveProfile.isPending ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      "Save Changes"
                    )}
                  </Button>
                </div>
              </form>
            </SheetContent>
          </Sheet>
        </div>

        {/* Name + bio */}
        <div className="mb-5">
          <h1 className="font-display text-xl md:text-2xl font-bold tracking-tight">
            {profile?.displayName ?? ""}
          </h1>
          <p
            className="text-sm mt-0.5"
            style={{ color: "oklch(0.58 0.016 255)" }}
          >
            @{profile?.username ?? ""}
          </p>
          {profile?.bio && (
            <p
              className="text-sm mt-3 leading-relaxed"
              style={{ color: "oklch(0.75 0.01 255)" }}
            >
              {profile.bio}
            </p>
          )}
        </div>

        {/* Stats row */}
        <div
          className="flex items-center gap-1 mb-6 p-4 rounded-2xl"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.13 0.009 265) 0%, oklch(0.11 0.008 268) 100%)",
            border: "1px solid oklch(0.18 0.011 263)",
          }}
        >
          {[
            { value: Number(profile?.postCount ?? 0), label: "Posts" },
            { value: profile?.followers.length ?? 0, label: "Followers" },
            { value: profile?.following.length ?? 0, label: "Following" },
          ].map((stat, i) => (
            <div key={stat.label} className="flex-1 text-center relative">
              {i > 0 && (
                <div
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-px h-6"
                  style={{ background: "oklch(0.2 0.013 263)" }}
                />
              )}
              <p
                className="font-display text-xl font-bold"
                style={{ color: "oklch(0.92 0.005 250)" }}
              >
                {stat.value.toLocaleString()}
              </p>
              <p
                className="text-xs mt-0.5"
                style={{ color: "oklch(0.52 0.016 255)" }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <Tabs defaultValue="posts">
          <TabsList
            className="w-full rounded-2xl p-1 mb-6 h-11"
            style={{
              background: "oklch(0.12 0.009 265)",
              border: "1px solid oklch(0.18 0.011 263)",
            }}
          >
            <TabsTrigger
              value="posts"
              data-ocid="profile.posts.tab"
              className="flex-1 rounded-xl text-sm font-medium transition-all data-[state=active]:shadow-none"
            >
              <Grid className="h-3.5 w-3.5 mr-1.5" />
              Posts
            </TabsTrigger>
            <TabsTrigger
              value="media"
              data-ocid="profile.media.tab"
              className="flex-1 rounded-xl text-sm font-medium transition-all data-[state=active]:shadow-none"
            >
              <Grid className="h-3.5 w-3.5 mr-1.5" />
              Media
            </TabsTrigger>
            <TabsTrigger
              value="likes"
              data-ocid="profile.likes.tab"
              className="flex-1 rounded-xl text-sm font-medium transition-all data-[state=active]:shadow-none"
            >
              <Heart className="h-3.5 w-3.5 mr-1.5" />
              Likes
            </TabsTrigger>
          </TabsList>

          <TabsContent value="posts">
            {posts.length === 0 ? (
              <div
                data-ocid="profile.posts.empty_state"
                className="text-center py-16 rounded-2xl"
                style={{
                  background: "oklch(0.11 0.008 265)",
                  border: "1px solid oklch(0.16 0.01 265)",
                }}
              >
                <p className="font-semibold mb-1">No posts yet</p>
                <p
                  className="text-sm"
                  style={{ color: "oklch(0.52 0.016 255)" }}
                >
                  Share something with the world!
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {posts.map((post, i) => (
                  <PostCard
                    key={post.id.toString()}
                    post={post}
                    author={profile ?? undefined}
                    index={i + 1}
                  />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="media">
            {posts.filter((p) => p.image).length === 0 ? (
              <div
                className="text-center py-16 rounded-2xl"
                style={{
                  background: "oklch(0.11 0.008 265)",
                  border: "1px solid oklch(0.16 0.01 265)",
                }}
              >
                <p className="font-semibold mb-1">No media yet</p>
                <p
                  className="text-sm"
                  style={{ color: "oklch(0.52 0.016 255)" }}
                >
                  Posts with images will appear here
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-1.5">
                {posts
                  .filter((p) => p.image)
                  .map((post) => (
                    <div
                      key={post.id.toString()}
                      className="aspect-square rounded-xl overflow-hidden"
                      style={{ background: "oklch(0.13 0.009 265)" }}
                    >
                      <img
                        src={post.image!.getDirectURL()}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="likes">
            <div
              className="text-center py-16 rounded-2xl"
              style={{
                background: "oklch(0.11 0.008 265)",
                border: "1px solid oklch(0.16 0.01 265)",
              }}
            >
              <Heart
                className="h-8 w-8 mx-auto mb-3"
                style={{ color: "oklch(0.62 0.22 25 / 0.4)" }}
              />
              <p className="font-semibold mb-1">Liked posts</p>
              <p className="text-sm" style={{ color: "oklch(0.52 0.016 255)" }}>
                Posts you've liked will appear here
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
