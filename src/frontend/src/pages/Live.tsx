import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye, Radio, Users } from "lucide-react";
import { toast } from "sonner";

const mockStreams = [
  {
    id: 1,
    title: "Building a Web3 Social App Live",
    host: "Alex Rivera",
    viewers: 1247,
    category: "Tech",
    gradient:
      "linear-gradient(135deg, oklch(0.22 0.06 260) 0%, oklch(0.15 0.04 200) 100%)",
    accentColor: "oklch(0.74 0.19 195)",
  },
  {
    id: 2,
    title: "Morning News & Coffee ☕",
    host: "Jordan Kim",
    viewers: 3891,
    category: "News",
    gradient:
      "linear-gradient(135deg, oklch(0.22 0.06 30) 0%, oklch(0.14 0.04 25) 100%)",
    accentColor: "oklch(0.75 0.18 32)",
  },
  {
    id: 3,
    title: "Marketing Masterclass: Growth Hacks",
    host: "Priya Sharma",
    viewers: 892,
    category: "Marketing",
    gradient:
      "linear-gradient(135deg, oklch(0.22 0.06 150) 0%, oklch(0.14 0.04 145) 100%)",
    accentColor: "oklch(0.7 0.17 155)",
  },
  {
    id: 4,
    title: "Startup Funding Q&A Session",
    host: "Marcus Chen",
    viewers: 2104,
    category: "Business",
    gradient:
      "linear-gradient(135deg, oklch(0.22 0.07 65) 0%, oklch(0.14 0.05 60) 100%)",
    accentColor: "oklch(0.8 0.16 65)",
  },
  {
    id: 5,
    title: "City Council Budget Discussion",
    host: "Sarah Mitchell",
    viewers: 5623,
    category: "Government",
    gradient:
      "linear-gradient(135deg, oklch(0.22 0.05 280) 0%, oklch(0.14 0.04 275) 100%)",
    accentColor: "oklch(0.65 0.18 280)",
  },
  {
    id: 6,
    title: "Lo-Fi Beats & Late Night Coding",
    host: "DJ Atlas",
    viewers: 443,
    category: "Music",
    gradient:
      "linear-gradient(135deg, oklch(0.2 0.08 340) 0%, oklch(0.14 0.05 330) 100%)",
    accentColor: "oklch(0.72 0.2 340)",
  },
];

function LiveBadge() {
  return (
    <span
      className="flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-bold"
      style={{
        background: "oklch(0.62 0.22 25 / 0.9)",
        color: "oklch(0.98 0.01 0)",
      }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"
        style={{ animationDuration: "1s" }}
      />
      LIVE
    </span>
  );
}

export function Live() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1
            className="font-display text-2xl font-bold flex items-center gap-2"
            style={{
              fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
            }}
          >
            <Radio className="h-5 w-5 text-primary" />
            Live Now
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {mockStreams.length} streams live right now
          </p>
        </div>
        <Button
          data-ocid="live.go_live.button"
          className="btn-gradient text-primary-foreground gap-2 h-9 text-sm"
          onClick={() => toast.info("Live streaming coming soon!")}
        >
          <Radio className="h-3.5 w-3.5" />
          Go Live
        </Button>
      </div>

      {/* Total viewers */}
      <div
        className="rounded-xl p-4 mb-6 flex items-center gap-4"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.14 0.025 195) 0%, oklch(0.1 0.015 200) 100%)",
          border: "1px solid oklch(0.74 0.19 195 / 0.2)",
        }}
      >
        <Users className="h-5 w-5 text-primary" />
        <div>
          <p className="text-sm font-semibold text-foreground">
            {mockStreams
              .reduce((acc, s) => acc + s.viewers, 0)
              .toLocaleString()}{" "}
            total viewers
          </p>
          <p className="text-xs text-muted-foreground">
            Watching ATLAs live streams
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockStreams.map((stream, idx) => (
          <div
            key={stream.id}
            data-ocid={`live.stream.item.${idx + 1}`}
            className="rounded-2xl overflow-hidden border card-hover cursor-pointer group"
            style={{
              borderColor: "oklch(0.22 0.015 260)",
            }}
          >
            {/* Thumbnail */}
            <div
              className="relative h-36"
              style={{ background: stream.gradient }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center transition-transform duration-200 group-hover:scale-110"
                  style={{
                    background: `${stream.accentColor}25`,
                    border: `2px solid ${stream.accentColor}50`,
                  }}
                >
                  <Radio
                    className="h-6 w-6"
                    style={{ color: stream.accentColor }}
                  />
                </div>
              </div>
              <div className="absolute top-2.5 left-2.5">
                <LiveBadge />
              </div>
              <div className="absolute top-2.5 right-2.5">
                <Badge
                  variant="outline"
                  className="text-xs border-white/20 text-white/80 bg-black/30 backdrop-blur-sm"
                >
                  {stream.category}
                </Badge>
              </div>
              <div
                className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5 px-2 py-1 rounded-full text-xs text-white/90"
                style={{ background: "oklch(0 0 0 / 0.5)" }}
              >
                <Eye className="h-3 w-3" />
                {stream.viewers.toLocaleString()}
              </div>
            </div>

            {/* Info */}
            <div
              className="p-3"
              style={{
                background:
                  "linear-gradient(160deg, oklch(0.135 0.011 258) 0%, oklch(0.105 0.008 268) 100%)",
              }}
            >
              <p className="font-semibold text-sm text-foreground line-clamp-1">
                {stream.title}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {stream.host}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
