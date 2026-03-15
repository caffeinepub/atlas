import { Badge } from "@/components/ui/badge";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  Bell,
  Briefcase,
  Compass,
  Home,
  Landmark,
  MessageSquare,
  Newspaper,
  Play,
  Plus,
  Radio,
  Search,
  Settings,
  Star,
  TrendingUp,
  User,
  Video,
} from "lucide-react";
import type React from "react";
import { useGetNotifications } from "../hooks/useQueries";
import { ATLAsLogo } from "./ATLAsLogo";

interface LayoutProps {
  children: React.ReactNode;
  onCreatePost: () => void;
}

export function Layout({ children, onCreatePost }: LayoutProps) {
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const { data: notifications = [] } = useGetNotifications();
  const unreadCount = notifications.filter((n) => !n.read).length;

  const sidebarItems = [
    { path: "/", icon: Home, label: "Home" },
    { path: "/search", icon: Search, label: "Search" },
    { path: "/explore", icon: Compass, label: "Explore" },
    {
      path: "/notifications",
      icon: Bell,
      label: "Notifications",
      badge: unreadCount,
    },
    { path: "/messages", icon: MessageSquare, label: "Messages" },
    { path: "/live", icon: Radio, label: "Live" },
    { path: "/shorts", icon: Play, label: "Shorts" },
    { path: "/videos", icon: Video, label: "Videos" },
    { path: "/news", icon: Newspaper, label: "News" },
    { path: "/marketing", icon: TrendingUp, label: "Marketing" },
    { path: "/business", icon: Briefcase, label: "Business" },
    { path: "/government", icon: Landmark, label: "Government" },
    { path: "/profile", icon: User, label: "Profile" },
    { path: "/subscription", icon: Star, label: "Subscription" },
    { path: "/settings", icon: Settings, label: "Settings" },
  ];

  // Mobile bottom bar: most important 5
  const mobileItems = [
    { path: "/", icon: Home, label: "Home" },
    { path: "/search", icon: Search, label: "Search" },
    { path: "/live", icon: Radio, label: "Live" },
    {
      path: "/notifications",
      icon: Bell,
      label: "Alerts",
      badge: unreadCount,
    },
    { path: "/profile", icon: User, label: "Profile" },
  ];

  const isActive = (path: string) =>
    path === "/" ? currentPath === "/" : currentPath.startsWith(path);

  return (
    <div className="min-h-screen bg-background flex">
      {/* Desktop Sidebar */}
      <aside
        className="hidden md:flex flex-col fixed left-0 top-0 h-full w-64 z-40 overflow-y-auto"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.065 0.007 270) 0%, oklch(0.055 0.005 268) 100%)",
          borderRight: "1px solid oklch(0.17 0.011 266)",
        }}
      >
        <div className="p-6 pb-5">
          <ATLAsLogo size="lg" />
        </div>

        <div className="px-3 mb-1">
          <span className="section-label px-2">Navigation</span>
        </div>

        <nav className="flex-1 px-3 py-2 space-y-0.5">
          {sidebarItems.map((item) => {
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                data-ocid={`nav.${item.label.toLowerCase().replace(/ /g, "_")}.link`}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200 group relative overflow-hidden ${
                  active
                    ? "nav-active-bg text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                }`}
              >
                {active && (
                  <div
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] rounded-r-full"
                    style={{
                      height: "60%",
                      background:
                        "linear-gradient(180deg, oklch(0.82 0.19 192) 0%, oklch(0.68 0.20 200) 100%)",
                      boxShadow: "0 0 8px oklch(0.74 0.19 195 / 0.8)",
                    }}
                  />
                )}
                <div className="relative">
                  <item.icon
                    className={`h-[18px] w-[18px] transition-transform duration-200 group-hover:scale-110 ${
                      active ? "text-primary" : ""
                    }`}
                  />
                  {item.badge && item.badge > 0 ? (
                    <span
                      className="absolute -top-1.5 -right-1.5 text-accent-foreground text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center"
                      style={{
                        background:
                          "linear-gradient(135deg, oklch(0.84 0.17 68) 0%, oklch(0.76 0.18 58) 100%)",
                        boxShadow: "0 0 8px oklch(0.80 0.16 65 / 0.5)",
                      }}
                    >
                      {item.badge > 9 ? "9+" : item.badge}
                    </span>
                  ) : null}
                </div>
                <span
                  className={`font-medium text-sm tracking-snug ${
                    active ? "text-primary" : ""
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4">
          <button
            type="button"
            onClick={onCreatePost}
            data-ocid="post.open_modal_button"
            className="btn-gradient w-full text-primary-foreground font-semibold rounded-xl gap-2 h-10 flex items-center justify-center text-sm cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            New Post
          </button>
        </div>

        <div
          className="p-4"
          style={{ borderTop: "1px solid oklch(0.17 0.011 266)" }}
        >
          <p className="text-xs text-muted-foreground text-center leading-relaxed">
            © {new Date().getFullYear()}.
            <br />
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary/70 hover:text-primary transition-colors duration-200"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 pb-20 md:pb-0">{children}</main>

      {/* Mobile Bottom Bar */}
      <nav
        className="fixed bottom-0 left-0 right-0 md:hidden backdrop-blur-xl border-t z-40"
        style={{
          background: "oklch(0.065 0.007 270 / 0.96)",
          borderColor: "oklch(0.17 0.011 266)",
        }}
      >
        <div className="flex items-center justify-around px-2 py-2">
          {mobileItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              data-ocid={`mobile.nav.${item.label.toLowerCase().replace(/ /g, "_")}.link`}
              className={`flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl transition-all duration-200 ${
                isActive(item.path) ? "text-primary" : "text-muted-foreground"
              }`}
            >
              <div className="relative">
                <item.icon className="h-5 w-5" />
                {item.badge && item.badge > 0 ? (
                  <span
                    className="absolute -top-1 -right-1 text-[10px] font-bold rounded-full w-3.5 h-3.5 flex items-center justify-center text-accent-foreground"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.84 0.17 68) 0%, oklch(0.76 0.18 58) 100%)",
                    }}
                  >
                    {item.badge > 9 ? "9+" : item.badge}
                  </span>
                ) : null}
              </div>
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          ))}
          <button
            type="button"
            onClick={onCreatePost}
            data-ocid="mobile.post.open_modal_button"
            className="flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl text-primary transition-all duration-200"
          >
            <Plus className="h-5 w-5" />
            <span className="text-[10px] font-medium">Post</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
