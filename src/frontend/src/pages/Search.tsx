import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "@tanstack/react-router";
import { Search as SearchIcon, Users } from "lucide-react";
import { useState } from "react";
import { useGetFeed, useSearchUsers } from "../hooks/useQueries";

export function Search() {
  const [query, setQuery] = useState("");
  const { data: users = [], isLoading: usersLoading } = useSearchUsers(query);
  const { data: posts = [] } = useGetFeed();

  const filteredPosts = query.trim()
    ? posts.filter((p) => p.content.toLowerCase().includes(query.toLowerCase()))
    : [];

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <h1
        className="font-display text-2xl font-bold mb-6"
        style={{ fontFamily: "'Bricolage Grotesque', system-ui, sans-serif" }}
      >
        Search ATLAs
      </h1>

      {/* Search input */}
      <div className="relative mb-6">
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          data-ocid="search.search_input"
          placeholder="Search users or posts…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-10 h-11 bg-card border-border text-foreground placeholder:text-muted-foreground"
        />
      </div>

      {!query.trim() ? (
        <div
          data-ocid="search.empty_state"
          className="flex flex-col items-center gap-4 py-20 text-muted-foreground"
        >
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.14 0.011 258) 0%, oklch(0.11 0.008 268) 100%)",
              border: "1px solid oklch(0.22 0.015 260)",
            }}
          >
            <SearchIcon className="h-7 w-7 text-primary/60" />
          </div>
          <div className="text-center">
            <p className="font-semibold text-foreground/70">Start searching</p>
            <p className="text-sm mt-1">Find users and posts on ATLAs</p>
          </div>
        </div>
      ) : (
        <Tabs defaultValue="users">
          <TabsList
            className="mb-4 bg-card border border-border"
            data-ocid="search.tab"
          >
            <TabsTrigger value="users" data-ocid="search.users.tab">
              Users
              {users.length > 0 && (
                <Badge className="ml-2 text-xs" variant="secondary">
                  {users.length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="posts" data-ocid="search.posts.tab">
              Posts
              {filteredPosts.length > 0 && (
                <Badge className="ml-2 text-xs" variant="secondary">
                  {filteredPosts.length}
                </Badge>
              )}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="users">
            {usersLoading ? (
              <div data-ocid="search.loading_state" className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-16 rounded-xl bg-card animate-pulse border border-border"
                  />
                ))}
              </div>
            ) : users.length === 0 ? (
              <div
                data-ocid="search.users.empty_state"
                className="py-12 text-center text-muted-foreground"
              >
                <Users className="h-8 w-8 mx-auto mb-3 opacity-40" />
                <p className="text-sm">
                  No users found for &ldquo;{query}&rdquo;
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {users.map((user, idx) => (
                  <Link
                    key={user.id.toString()}
                    to="/user/$principal"
                    params={{ principal: user.id.toString() }}
                    data-ocid={`search.user.item.${idx + 1}`}
                    className="flex items-center gap-3 p-3 rounded-xl card-gradient card-shadow card-hover border border-border hover:border-primary/20 transition-all"
                  >
                    <Avatar className="h-10 w-10 avatar-ring">
                      <AvatarFallback
                        className="font-semibold text-sm"
                        style={{
                          background:
                            "linear-gradient(135deg, oklch(0.74 0.19 195 / 0.3) 0%, oklch(0.68 0.2 200 / 0.2) 100%)",
                          color: "oklch(0.82 0.19 192)",
                        }}
                      >
                        {user.displayName?.[0]?.toUpperCase() ?? "?"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-foreground truncate">
                        {user.displayName}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        @{user.username}
                      </p>
                    </div>
                    <Badge variant="outline" className="text-xs border-border">
                      {Number(user.followers.length)} followers
                    </Badge>
                  </Link>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="posts">
            {filteredPosts.length === 0 ? (
              <div
                data-ocid="search.posts.empty_state"
                className="py-12 text-center text-muted-foreground"
              >
                <SearchIcon className="h-8 w-8 mx-auto mb-3 opacity-40" />
                <p className="text-sm">
                  No posts found for &ldquo;{query}&rdquo;
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {filteredPosts.map((post, idx) => (
                  <div
                    key={post.id.toString()}
                    data-ocid={`search.post.item.${idx + 1}`}
                    className="p-4 rounded-xl card-gradient card-shadow border border-border"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Badge
                        variant="outline"
                        className="text-xs border-primary/30 text-primary"
                      >
                        {post.category}
                      </Badge>
                    </div>
                    <p className="text-sm text-foreground/90 line-clamp-3">
                      {post.content}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
}
