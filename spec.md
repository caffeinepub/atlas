# ATLAs Social Platform - Feature Expansion

## Current State
ATLAs is a full-stack social platform with:
- Feed, Explore, Notifications, Profile, UserProfile pages
- Messages, Videos, VoiceCall, VideoCall pages
- Category feeds: News, Marketing, Business, Government
- Post creation with categories
- Follow/unfollow, likes, comments, notifications
- Authorization and blob-storage components
- Dark mode, stylish design with gradient cards

## Requested Changes (Diff)

### Add
- **Search page**: Global search for users and posts, with search bar prominently in the UI and a dedicated `/search` route
- **Settings page**: User settings including profile editing, notification preferences, theme/appearance toggles, account management at `/settings`
- **Subscription page**: Subscription tiers (Free, Pro, Premium) with feature comparison and upgrade prompts at `/subscription`
- **Live page**: Live streaming section showing active/upcoming live streams, join stream UI at `/live`
- **Short Videos page (Shorts/Reels)**: Vertical short video feed with swipe-style navigation at `/shorts`
- **PostCategory**: Add `#live` and `#short` categories to backend
- **LiveStream type**: Backend support for live stream sessions (title, host, viewerCount, status, createdAt)
- **Search backend**: `searchPosts` query that filters posts by text content

### Modify
- Navigation (Layout/sidebar) to include links to Search, Settings, Subscription, Live, Shorts
- Post creation modal to support `#live` and `#short` categories
- App.tsx to register new routes

### Remove
- Nothing removed

## Implementation Plan
1. Update backend: add `#live` and `#short` to PostCategory, add LiveStream type and CRUD, add `searchPosts` query
2. Add new frontend pages: Search, Settings, Subscription, Live, Shorts
3. Update Layout navigation with new links
4. Register new routes in App.tsx
5. Wire search bar in Explore/Search to call both `searchUsers` and `searchPosts`
