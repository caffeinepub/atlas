import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Bell, LogOut, Moon, Save, Shield, Sparkles, User } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useGetCallerUserProfile, useSaveProfile } from "../hooks/useQueries";

export function Settings() {
  const { data: profile } = useGetCallerUserProfile();
  const saveProfile = useSaveProfile();
  const { clear } = useInternetIdentity();

  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [bio, setBio] = useState("");

  const [notifLikes, setNotifLikes] = useState(true);
  const [notifComments, setNotifComments] = useState(true);
  const [notifFollows, setNotifFollows] = useState(true);

  useEffect(() => {
    if (profile) {
      setUsername(profile.username ?? "");
      setDisplayName(profile.displayName ?? "");
      setBio(profile.bio ?? "");
    }
  }, [profile]);

  const handleSaveProfile = async () => {
    try {
      await saveProfile.mutateAsync({ username, displayName, bio });
      toast.success("Profile updated successfully");
    } catch {
      toast.error("Failed to update profile");
    }
  };

  const SectionCard = ({
    icon: Icon,
    title,
    subtitle,
    children,
  }: {
    icon: React.ElementType;
    title: string;
    subtitle: string;
    children: React.ReactNode;
  }) => (
    <div className="rounded-2xl border border-border card-gradient card-shadow">
      <div className="p-5 flex items-start gap-3">
        <div
          className="p-2 rounded-xl"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.74 0.19 195 / 0.15) 0%, oklch(0.74 0.19 195 / 0.05) 100%)",
            border: "1px solid oklch(0.74 0.19 195 / 0.15)",
          }}
        >
          <Icon className="h-4 w-4 text-primary" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground text-sm">{title}</h3>
          <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>
        </div>
      </div>
      <Separator className="bg-border" />
      <div className="p-5">{children}</div>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <div className="flex items-center gap-3 mb-8">
        <div>
          <h1
            className="font-display text-2xl font-bold"
            style={{
              fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
            }}
          >
            Settings
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Manage your account and preferences
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Account section */}
        <SectionCard
          icon={User}
          title="Account"
          subtitle="Update your profile information"
        >
          <div className="flex items-center gap-4 mb-5">
            <Avatar className="h-14 w-14">
              <AvatarFallback
                className="text-lg font-bold"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.74 0.19 195 / 0.3) 0%, oklch(0.68 0.2 200 / 0.2) 100%)",
                  color: "oklch(0.82 0.19 192)",
                }}
              >
                {displayName?.[0]?.toUpperCase() ?? "?"}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold text-foreground">
                {displayName || "Set display name"}
              </p>
              <p className="text-sm text-muted-foreground">
                @{username || "username"}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">
                  Username
                </Label>
                <Input
                  data-ocid="settings.username.input"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="username"
                  className="bg-input/50 border-border h-9 text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">
                  Display Name
                </Label>
                <Input
                  data-ocid="settings.displayname.input"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Display name"
                  className="bg-input/50 border-border h-9 text-sm"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">Bio</Label>
              <Textarea
                data-ocid="settings.bio.textarea"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Tell the world about yourself…"
                rows={3}
                className="bg-input/50 border-border text-sm resize-none"
              />
            </div>
            <Button
              data-ocid="settings.save_button"
              onClick={handleSaveProfile}
              disabled={saveProfile.isPending}
              className="btn-gradient text-primary-foreground h-9 text-sm gap-2"
            >
              <Save className="h-3.5 w-3.5" />
              {saveProfile.isPending ? "Saving…" : "Save Changes"}
            </Button>
          </div>
        </SectionCard>

        {/* Notifications */}
        <SectionCard
          icon={Bell}
          title="Notifications"
          subtitle="Control which notifications you receive"
        >
          <div className="space-y-4">
            {[
              {
                id: "likes",
                label: "Likes",
                desc: "When someone likes your post",
                value: notifLikes,
                set: setNotifLikes,
                ocid: "settings.notif.likes.switch",
              },
              {
                id: "comments",
                label: "Comments",
                desc: "When someone comments on your post",
                value: notifComments,
                set: setNotifComments,
                ocid: "settings.notif.comments.switch",
              },
              {
                id: "follows",
                label: "Follows",
                desc: "When someone follows you",
                value: notifFollows,
                set: setNotifFollows,
                ocid: "settings.notif.follows.switch",
              },
            ].map((item) => (
              <div key={item.id} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {item.label}
                  </p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
                <Switch
                  data-ocid={item.ocid}
                  checked={item.value}
                  onCheckedChange={item.set}
                />
              </div>
            ))}
          </div>
        </SectionCard>

        {/* Appearance */}
        <SectionCard
          icon={Moon}
          title="Appearance"
          subtitle="Visual preferences for ATLAs"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Dark Mode</p>
              <p className="text-xs text-muted-foreground">
                ATLAs is designed in dark mode
              </p>
            </div>
            <Badge
              className="gap-1.5"
              style={{
                background: "oklch(0.74 0.19 195 / 0.15)",
                color: "oklch(0.82 0.19 192)",
                border: "1px solid oklch(0.74 0.19 195 / 0.25)",
              }}
            >
              <Moon className="h-3 w-3" />
              Always On
            </Badge>
          </div>
        </SectionCard>

        {/* Subscription */}
        <SectionCard
          icon={Sparkles}
          title="Subscription"
          subtitle="Your current plan and billing"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Free Plan</p>
              <p className="text-xs text-muted-foreground">
                Upgrade for more features
              </p>
            </div>
            <Button
              data-ocid="settings.subscription.button"
              size="sm"
              variant="outline"
              className="border-primary/40 text-primary hover:bg-primary/10 h-8 text-xs"
              onClick={() => {
                window.location.href = "/subscription";
              }}
            >
              Upgrade
            </Button>
          </div>
        </SectionCard>

        {/* Security */}
        <SectionCard
          icon={Shield}
          title="Account Actions"
          subtitle="Manage your session and security"
        >
          <Button
            data-ocid="settings.signout.button"
            variant="outline"
            className="border-destructive/40 text-destructive hover:bg-destructive/10 gap-2 h-9 text-sm"
            onClick={() => {
              clear();
              toast.success("Signed out successfully");
            }}
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </Button>
        </SectionCard>
      </div>
    </div>
  );
}
