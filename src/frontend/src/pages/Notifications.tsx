import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { Bell, Heart, MessageCircle, UserPlus } from "lucide-react";
import { useEffect } from "react";
import { Variant_like_post_comment_follow } from "../backend.d";
import {
  useGetNotifications,
  useMarkNotificationRead,
} from "../hooks/useQueries";

function formatTime(timestamp: bigint): string {
  const ms = Number(timestamp / BigInt(1_000_000));
  const now = Date.now();
  const diff = now - ms;
  if (diff < 60_000) return "just now";
  if (diff < 3_600_000) return `${Math.floor(diff / 60_000)}m ago`;
  if (diff < 86_400_000) return `${Math.floor(diff / 3_600_000)}h ago`;
  return new Date(ms).toLocaleDateString();
}

function isToday(timestamp: bigint): boolean {
  const ms = Number(timestamp / BigInt(1_000_000));
  const now = new Date();
  const date = new Date(ms);
  return date.toDateString() === now.toDateString();
}

function isYesterday(timestamp: bigint): boolean {
  const ms = Number(timestamp / BigInt(1_000_000));
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return new Date(ms).toDateString() === yesterday.toDateString();
}

const notifConfig = {
  [Variant_like_post_comment_follow.like]: {
    icon: Heart,
    gradient:
      "linear-gradient(135deg, oklch(0.62 0.22 25 / 0.2) 0%, oklch(0.62 0.22 25 / 0.08) 100%)",
    iconColor: "oklch(0.72 0.2 25)",
    borderColor: "oklch(0.62 0.22 25 / 0.2)",
    label: "liked your post",
  },
  [Variant_like_post_comment_follow.comment]: {
    icon: MessageCircle,
    gradient:
      "linear-gradient(135deg, oklch(0.74 0.19 195 / 0.15) 0%, oklch(0.74 0.19 195 / 0.05) 100%)",
    iconColor: "oklch(0.78 0.19 195)",
    borderColor: "oklch(0.74 0.19 195 / 0.2)",
    label: "commented on your post",
  },
  [Variant_like_post_comment_follow.follow]: {
    icon: UserPlus,
    gradient:
      "linear-gradient(135deg, oklch(0.80 0.16 65 / 0.18) 0%, oklch(0.80 0.16 65 / 0.06) 100%)",
    iconColor: "oklch(0.82 0.16 65)",
    borderColor: "oklch(0.80 0.16 65 / 0.22)",
    label: "started following you",
  },
  [Variant_like_post_comment_follow.post]: {
    icon: Bell,
    gradient:
      "linear-gradient(135deg, oklch(0.14 0.009 265) 0%, oklch(0.11 0.007 268) 100%)",
    iconColor: "oklch(0.55 0.015 258)",
    borderColor: "oklch(0.2 0.013 263)",
    label: "posted something new",
  },
};

type NotifGroup = {
  label: string;
  items: ReturnType<typeof useGetNotifications>["data"];
};

export function Notifications() {
  const { data: notifications = [], isLoading } = useGetNotifications();
  const markRead = useMarkNotificationRead();

  // biome-ignore lint/correctness/useExhaustiveDependencies: intentionally run on length change only
  useEffect(() => {
    const unread = notifications.filter((n) => !n.read);
    if (unread.length > 0) {
      Promise.all(unread.map((n) => markRead.mutateAsync(n.id))).catch(
        () => {},
      );
    }
  }, [notifications.length]);

  // Group notifications
  const groups: NotifGroup[] = [
    {
      label: "Today",
      items: notifications.filter((n) => isToday(n.createdAt)),
    },
    {
      label: "Yesterday",
      items: notifications.filter((n) => isYesterday(n.createdAt)),
    },
    {
      label: "Earlier",
      items: notifications.filter(
        (n) => !isToday(n.createdAt) && !isYesterday(n.createdAt),
      ),
    },
  ].filter((g) => g.items && g.items.length > 0);

  const allInGroups = groups.flatMap((g) => g.items ?? []);
  const ungrouped = notifications.filter(
    (n) => !allInGroups.find((a) => a.id === n.id),
  );

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.74 0.19 195 / 0.12) 0%, oklch(0.74 0.19 195 / 0.05) 100%)",
            border: "1px solid oklch(0.74 0.19 195 / 0.18)",
          }}
        >
          <Bell className="h-5 w-5" style={{ color: "oklch(0.78 0.19 195)" }} />
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight">
            Notifications
          </h1>
          {notifications.filter((n) => !n.read).length > 0 && (
            <p
              className="text-xs mt-0.5"
              style={{ color: "oklch(0.78 0.19 195)" }}
            >
              {notifications.filter((n) => !n.read).length} unread
            </p>
          )}
        </div>
      </div>

      {isLoading ? (
        <div data-ocid="notifications.loading_state" className="space-y-2">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="flex items-center gap-4 p-4 rounded-2xl"
              style={{
                background: "oklch(0.12 0.009 265)",
                border: "1px solid oklch(0.17 0.011 263)",
              }}
            >
              <Skeleton
                className="h-11 w-11 rounded-2xl shrink-0"
                style={{ background: "oklch(0.16 0.01 265)" }}
              />
              <div className="space-y-2 flex-1">
                <Skeleton
                  className="h-3 w-52"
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
      ) : notifications.length === 0 ? (
        <div
          data-ocid="notifications.empty_state"
          className="text-center py-20 space-y-5"
        >
          <div
            className="w-18 h-18 rounded-3xl mx-auto flex items-center justify-center"
            style={{
              width: "4.5rem",
              height: "4.5rem",
              background: "oklch(0.74 0.19 195 / 0.07)",
              border: "1px solid oklch(0.74 0.19 195 / 0.14)",
            }}
          >
            <Bell
              className="h-7 w-7"
              style={{ color: "oklch(0.74 0.19 195 / 0.55)" }}
            />
          </div>
          <div>
            <p className="font-semibold text-foreground mb-1.5">
              You're all caught up
            </p>
            <p className="text-sm" style={{ color: "oklch(0.52 0.016 255)" }}>
              When someone likes or comments on your posts, you'll see it here
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {(groups.length > 0
            ? groups
            : [{ label: "", items: notifications }]
          ).map((group) => (
            <div key={group.label}>
              {group.label && (
                <div className="flex items-center gap-3 mb-3">
                  <span
                    className="text-xs font-semibold uppercase tracking-wider"
                    style={{ color: "oklch(0.52 0.016 255)" }}
                  >
                    {group.label}
                  </span>
                  <div
                    className="flex-1 h-px"
                    style={{ background: "oklch(0.17 0.011 263)" }}
                  />
                </div>
              )}
              <div className="space-y-2">
                {(group.items ?? []).map((notif, i) => {
                  const config = notifConfig[notif.notificationType];
                  const Icon = config.icon;
                  const fromShort = notif.fromUser.toString().slice(0, 8);
                  const notifIndex = notifications.indexOf(notif) + 1;
                  return (
                    <div
                      key={notif.id.toString()}
                      data-ocid={`notifications.item.${notifIndex}`}
                      className="flex items-center gap-4 p-4 rounded-2xl transition-all duration-200"
                      style={{
                        background: !notif.read
                          ? "linear-gradient(135deg, oklch(0.74 0.19 195 / 0.07) 0%, oklch(0.74 0.19 195 / 0.02) 100%)"
                          : config.gradient,
                        border: `1px solid ${
                          !notif.read
                            ? "oklch(0.74 0.19 195 / 0.18)"
                            : config.borderColor
                        }`,
                        animationDelay: `${i * 60}ms`,
                        animation: "fade-in 0.4s ease-out both",
                      }}
                    >
                      <div
                        className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0"
                        style={{
                          background: config.gradient,
                          border: `1px solid ${config.borderColor}`,
                        }}
                      >
                        <Icon
                          className="h-5 w-5"
                          style={{ color: config.iconColor }}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm">
                          <span
                            className="font-semibold"
                            style={{ color: "oklch(0.92 0.005 250)" }}
                          >
                            {fromShort}...
                          </span>{" "}
                          <span style={{ color: "oklch(0.72 0.012 258)" }}>
                            {config.label}
                          </span>
                        </p>
                        <p
                          className="text-xs mt-0.5"
                          style={{ color: "oklch(0.48 0.014 255)" }}
                        >
                          {formatTime(notif.createdAt)}
                        </p>
                      </div>
                      {!notif.read && (
                        <div
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{
                            background: "oklch(0.78 0.19 195)",
                            boxShadow: "0 0 8px oklch(0.74 0.19 195 / 0.6)",
                          }}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
          {ungrouped.length > 0 && (
            <div className="space-y-2">
              {ungrouped.map((notif, i) => {
                const config = notifConfig[notif.notificationType];
                const Icon = config.icon;
                const fromShort = notif.fromUser.toString().slice(0, 8);
                const notifIndex = notifications.indexOf(notif) + 1;
                return (
                  <div
                    key={notif.id.toString()}
                    data-ocid={`notifications.item.${notifIndex}`}
                    className="flex items-center gap-4 p-4 rounded-2xl"
                    style={{
                      background: config.gradient,
                      border: `1px solid ${config.borderColor}`,
                      animation: "fade-in 0.4s ease-out both",
                      animationDelay: `${i * 60}ms`,
                    }}
                  >
                    <div
                      className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0"
                      style={{
                        background: config.gradient,
                        border: `1px solid ${config.borderColor}`,
                      }}
                    >
                      <Icon
                        className="h-5 w-5"
                        style={{ color: config.iconColor }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm">
                        <span
                          className="font-semibold"
                          style={{ color: "oklch(0.92 0.005 250)" }}
                        >
                          {fromShort}...
                        </span>{" "}
                        <span style={{ color: "oklch(0.72 0.012 258)" }}>
                          {config.label}
                        </span>
                      </p>
                      <p
                        className="text-xs mt-0.5"
                        style={{ color: "oklch(0.48 0.014 255)" }}
                      >
                        {formatTime(notif.createdAt)}
                      </p>
                    </div>
                    {!notif.read && (
                      <div
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{
                          background: "oklch(0.78 0.19 195)",
                          boxShadow: "0 0 8px oklch(0.74 0.19 195 / 0.6)",
                        }}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
