import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import { Mic, MicOff, Phone, PhoneOff } from "lucide-react";
import { useEffect, useState } from "react";

const STATUS_CYCLE = ["Calling...", "Ringing...", "Connecting..."];

export function VoiceCall() {
  const navigate = useNavigate();
  const [statusIdx, setStatusIdx] = useState(0);
  const [muted, setMuted] = useState(false);
  const [callAccepted, setCallAccepted] = useState(false);

  useEffect(() => {
    if (callAccepted) return;
    const interval = setInterval(() => {
      setStatusIdx((prev) => (prev + 1) % STATUS_CYCLE.length);
    }, 1800);
    return () => clearInterval(interval);
  }, [callAccepted]);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-between py-16 px-6">
      {/* Top info */}
      <div className="text-center space-y-1">
        <p className="text-sm text-muted-foreground">Voice Call</p>
      </div>

      {/* Avatar */}
      <div className="flex flex-col items-center gap-6">
        <div className="relative">
          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 border-2 border-primary/30 flex items-center justify-center">
            <span className="font-display text-4xl font-bold text-primary/60">
              A
            </span>
          </div>
          {!callAccepted && (
            <>
              <span className="absolute inset-0 rounded-full border-2 border-primary/20 animate-ping" />
              <span
                className="absolute inset-[-8px] rounded-full border border-primary/10 animate-ping"
                style={{ animationDelay: "0.5s" }}
              />
            </>
          )}
        </div>
        <div className="text-center">
          <h2 className="font-display text-2xl font-bold">ATLAs User</h2>
          <p className="text-muted-foreground text-sm mt-1">
            {callAccepted ? "Connected" : STATUS_CYCLE[statusIdx]}
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-8">
        <button
          type="button"
          data-ocid="call.toggle"
          onClick={() => setMuted((m) => !m)}
          className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${
            muted
              ? "bg-muted-foreground/20 text-muted-foreground"
              : "bg-muted/50 text-foreground hover:bg-muted"
          }`}
        >
          {muted ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
        </button>

        {!callAccepted && (
          <button
            type="button"
            data-ocid="call.primary_button"
            onClick={() => setCallAccepted(true)}
            className="w-16 h-16 rounded-full bg-green-500 hover:bg-green-400 flex items-center justify-center transition-all shadow-lg shadow-green-500/30"
          >
            <Phone className="h-6 w-6 text-white" />
          </button>
        )}

        <button
          type="button"
          data-ocid="call.delete_button"
          onClick={() => navigate({ to: "/messages" })}
          className="w-16 h-16 rounded-full bg-red-500 hover:bg-red-400 flex items-center justify-center transition-all shadow-lg shadow-red-500/30"
        >
          <PhoneOff className="h-6 w-6 text-white" />
        </button>
      </div>
    </div>
  );
}
