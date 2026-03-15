import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ImagePlus, Loader2, X } from "lucide-react";
import type React from "react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { ExternalBlob } from "../backend";
import { PostCategory } from "../backend.d";
import { type UserProfileView, useCreatePost } from "../hooks/useQueries";

interface CreatePostModalProps {
  open: boolean;
  onClose: () => void;
  currentUser?: UserProfileView | null;
}

const CATEGORY_OPTIONS: { value: PostCategory; label: string }[] = [
  { value: PostCategory.general, label: "General" },
  { value: PostCategory.news, label: "News" },
  { value: PostCategory.marketing, label: "Marketing" },
  { value: PostCategory.business, label: "Business" },
  { value: PostCategory.government, label: "Government" },
  { value: PostCategory.video, label: "Video" },
];

export function CreatePostModal({
  open,
  onClose,
  currentUser,
}: CreatePostModalProps) {
  const [content, setContent] = useState("");
  const [category, setCategory] = useState<PostCategory>(PostCategory.general);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const createPost = useCreatePost();

  const avatarUrl = currentUser?.avatar
    ? currentUser.avatar.getDirectURL()
    : undefined;
  const initials = currentUser?.displayName?.slice(0, 2).toUpperCase() ?? "?";

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    const url = URL.createObjectURL(file);
    setImagePreview(url);
  };

  const removeImage = () => {
    setImageFile(null);
    if (imagePreview) URL.revokeObjectURL(imagePreview);
    setImagePreview(null);
    setUploadProgress(0);
  };

  const handleSubmit = async () => {
    if (!content.trim() && !imageFile) return;
    try {
      let image: ExternalBlob | undefined;
      if (imageFile) {
        const bytes = new Uint8Array(await imageFile.arrayBuffer());
        image = ExternalBlob.fromBytes(bytes).withUploadProgress((pct) =>
          setUploadProgress(pct),
        );
      }
      await createPost.mutateAsync({
        content: content.trim(),
        category,
        image,
      });
      toast.success("Post published!");
      setContent("");
      setCategory(PostCategory.general);
      removeImage();
      onClose();
    } catch {
      toast.error("Failed to publish post. Please try again.");
    }
  };

  const handleClose = () => {
    if (!createPost.isPending) {
      setContent("");
      setCategory(PostCategory.general);
      removeImage();
      onClose();
    }
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && handleClose()}>
      <DialogContent
        data-ocid="post.dialog"
        className="bg-card border-border max-w-lg rounded-2xl"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-lg font-semibold">
            Create Post
          </DialogTitle>
        </DialogHeader>

        <div className="flex gap-3 mt-2">
          <Avatar className="h-10 w-10 shrink-0 ring-2 ring-border">
            <AvatarImage src={avatarUrl} />
            <AvatarFallback className="bg-primary/20 text-primary font-semibold text-sm">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-3">
            <div className="text-sm font-medium text-foreground">
              {currentUser?.displayName ?? "You"}
              <span className="text-muted-foreground font-normal ml-1">
                @{currentUser?.username ?? ""}
              </span>
            </div>
            <Textarea
              placeholder="What's on your mind?"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              data-ocid="post.textarea"
              className="min-h-[100px] resize-none bg-muted/20 border-border/60 rounded-xl text-sm focus:border-primary/50 placeholder:text-muted-foreground/50"
              autoFocus
            />

            {/* Category selector */}
            <Select
              value={category}
              onValueChange={(val) => setCategory(val as PostCategory)}
            >
              <SelectTrigger
                data-ocid="post.select"
                className="rounded-xl bg-muted/20 border-border/60 text-sm focus:border-primary/50"
              >
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent className="rounded-xl">
                {CATEGORY_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {imagePreview && (
              <div className="relative rounded-xl overflow-hidden border border-border">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full max-h-60 object-cover"
                />
                <button
                  type="button"
                  onClick={removeImage}
                  className="absolute top-2 right-2 bg-background/80 hover:bg-background rounded-full p-1 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}

            {createPost.isPending && uploadProgress > 0 && (
              <div data-ocid="post.loading_state" className="space-y-1">
                <p className="text-xs text-muted-foreground">
                  Uploading image... {uploadProgress}%
                </p>
                <Progress value={uploadProgress} className="h-1" />
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-border mt-2">
          <div className="flex items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageSelect}
              className="hidden"
            />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
              data-ocid="post.upload_button"
              disabled={createPost.isPending}
              className="gap-2 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-xl"
            >
              <ImagePlus className="h-4 w-4" />
              <span className="text-xs">Photo</span>
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClose}
              data-ocid="post.cancel_button"
              disabled={createPost.isPending}
              className="rounded-xl text-muted-foreground"
            >
              Cancel
            </Button>
            <Button
              size="sm"
              onClick={handleSubmit}
              data-ocid="post.submit_button"
              disabled={(!content.trim() && !imageFile) || createPost.isPending}
              className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl px-5 font-semibold atlas-glow-sm"
            >
              {createPost.isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-1" />{" "}
                  Publishing...
                </>
              ) : (
                "Publish"
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
