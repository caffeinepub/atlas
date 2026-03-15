import { Toaster } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Briefcase, Landmark, Newspaper, TrendingUp } from "lucide-react";
import React, { useState } from "react";
import { PostCategory } from "./backend.d";
import { CreatePostModal } from "./components/CreatePostModal";
import { Layout } from "./components/Layout";
import { LoginPage } from "./components/LoginPage";
import { ProfileSetup } from "./components/ProfileSetup";
import { useInternetIdentity } from "./hooks/useInternetIdentity";
import { useGetCallerUserProfile } from "./hooks/useQueries";
import { CategoryFeed } from "./pages/CategoryFeed";
import { Explore } from "./pages/Explore";
import { Home } from "./pages/Home";
import { Live } from "./pages/Live";
import { Messages } from "./pages/Messages";
import { Notifications } from "./pages/Notifications";
import { Profile } from "./pages/Profile";
import { Search } from "./pages/Search";
import { Settings } from "./pages/Settings";
import { Shorts } from "./pages/Shorts";
import { Subscription } from "./pages/Subscription";
import { UserProfile } from "./pages/UserProfile";
import { VideoCall } from "./pages/VideoCall";
import { Videos } from "./pages/Videos";
import { VoiceCall } from "./pages/VoiceCall";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
    },
  },
});

// Root route wrapper with auth guard
function AppRoot() {
  const { identity, isInitializing } = useInternetIdentity();
  const {
    data: profile,
    isLoading: profileLoading,
    isFetched,
  } = useGetCallerUserProfile();
  const [_createPostOpen, setCreatePostOpen] = useState(false);

  const isAuthenticated = !!identity;
  const showProfileSetup =
    isAuthenticated && !profileLoading && isFetched && profile === null;

  if (isInitializing || (isAuthenticated && profileLoading)) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <span
            className="font-display font-bold text-4xl tracking-tight select-none"
            style={{
              fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
            }}
          >
            <span className="text-foreground">ATL</span>
            <span
              className="text-primary"
              style={{ fontWeight: 300, fontStyle: "italic" }}
            >
              As
            </span>
          </span>
          <div className="w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  if (showProfileSetup) {
    return (
      <ProfileSetup
        onComplete={() =>
          queryClient.invalidateQueries({ queryKey: ["currentUserProfile"] })
        }
      />
    );
  }

  return (
    <Layout onCreatePost={() => setCreatePostOpen(true)}>
      <Outlet />
      <CreatePostModal
        open={_createPostOpen}
        onClose={() => setCreatePostOpen(false)}
        currentUser={profile}
      />
    </Layout>
  );
}

// Routes
const rootRoute = createRootRoute({
  component: AppRoot,
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: function HomeRoute() {
    const [_createPostOpen, setCreatePostOpen] = useState(false);
    return <Home onCreatePost={() => setCreatePostOpen(true)} />;
  },
});

const exploreRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/explore",
  component: Explore,
});

const notificationsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/notifications",
  component: Notifications,
});

const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profile",
  component: Profile,
});

const userProfileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/user/$principal",
  component: function UserProfileRoute() {
    const { principal } = userProfileRoute.useParams();
    return <UserProfile principal={principal} />;
  },
});

const messagesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/messages",
  component: Messages,
});

const videosRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/videos",
  component: Videos,
});

const voiceCallRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/call",
  component: VoiceCall,
});

const videoCallRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/video-call",
  component: VideoCall,
});

const newsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/news",
  component: function NewsRoute() {
    return (
      <CategoryFeed
        category={PostCategory.news}
        title="News"
        icon={Newspaper}
        emptyMessage="Follow sources or create news posts to see them here"
      />
    );
  },
});

const marketingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/marketing",
  component: function MarketingRoute() {
    return (
      <CategoryFeed
        category={PostCategory.marketing}
        title="Marketing"
        icon={TrendingUp}
        emptyMessage="Share campaigns, tips, and marketing insights here"
      />
    );
  },
});

const businessRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/business",
  component: function BusinessRoute() {
    return (
      <CategoryFeed
        category={PostCategory.business}
        title="Business"
        icon={Briefcase}
        emptyMessage="Share business updates, deals, and opportunities here"
      />
    );
  },
});

const governmentRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/government",
  component: function GovernmentRoute() {
    return (
      <CategoryFeed
        category={PostCategory.government}
        title="Government"
        icon={Landmark}
        emptyMessage="Share policy updates, civic news, and public announcements"
      />
    );
  },
});

const searchRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/search",
  component: Search,
});

const settingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/settings",
  component: Settings,
});

const subscriptionRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/subscription",
  component: Subscription,
});

const liveRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/live",
  component: Live,
});

const shortsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/shorts",
  component: Shorts,
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  exploreRoute,
  notificationsRoute,
  profileRoute,
  userProfileRoute,
  messagesRoute,
  videosRoute,
  voiceCallRoute,
  videoCallRoute,
  newsRoute,
  marketingRoute,
  businessRoute,
  governmentRoute,
  searchRoute,
  settingsRoute,
  subscriptionRoute,
  liveRoute,
  shortsRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <Toaster richColors position="top-right" />
    </QueryClientProvider>
  );
}
