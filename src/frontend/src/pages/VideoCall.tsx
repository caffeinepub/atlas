import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import { Camera, CameraOff, Mic, MicOff, PhoneOff } from "lucide-react";
import { useState } from "react";

export function VideoCall() {
  const navigate = useNavigate();
  const [muted, setMuted] = useState(false);
  const [cameraOff, setCameraOff] = useState(false);

  return (
    <div className="min-h-screen bg-black flex flex-col">
      {/* Caller info bar */}
      <div className="absolute top-0 left-0 right-0 z-10 p-4 flex items-center justify-between bg-gradient-to-b from-black/70 to-transparent">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary/30 flex items-center justify-center">
            <span className="text-primary font-bold text-sm">A</span>
          </div>
          <div>
            <p className="text-white text-sm font-semibold">ATLAs User</p>
            <p className="text-white/60 text-xs">Video Call</p>
          </div>
        </div>
      </div>

      {/* Remote video (main area) */}
      <div className="flex-1 relative flex items-center justify-center bg-zinc-900">
        <div className="flex flex-col items-center gap-4 text-white/30">
          <CameraOff className="h-16 w-16" />
          <p className="text-sm">Camera off</p>
        </div>

        {/* Local video PiP */}
        <div
          data-ocid="videocall.card"
          className="absolute bottom-4 right-4 w-28 h-40 bg-zinc-800 rounded-2xl border border-white/10 overflow-hidden flex items-center justify-center"
        >
          {cameraOff ? (
            <CameraOff className="h-6 w-6 text-white/30" />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
              <span className="font-bold text-primary/50 text-2xl">You</span>
            </div>
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="absolute bottom-0 left-0 right-0 z-10 p-6 flex items-center justify-center gap-5 bg-gradient-to-t from-black/80 to-transparent">
        <button
          type="button"
          data-ocid="videocall.toggle"
          onClick={() => setMuted((m) => !m)}
          className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
            muted
              ? "bg-white/10 text-white/40"
              : "bg-white/20 text-white hover:bg-white/30"
          }`}
        >
          {muted ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
        </button>

        <button
          type="button"
          data-ocid="videocall.delete_button"
          onClick={() => navigate({ to: "/messages" })}
          className="w-14 h-14 rounded-full bg-red-500 hover:bg-red-400 flex items-center justify-center transition-all shadow-lg shadow-red-500/40"
        >
          <PhoneOff className="h-5 w-5 text-white" />
        </button>

        <button
          type="button"
          data-ocid="videocall.secondary_button"
          onClick={() => setCameraOff((c) => !c)}
          className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
            cameraOff
              ? "bg-white/10 text-white/40"
              : "bg-white/20 text-white hover:bg-white/30"
          }`}
        >
          {cameraOff ? (
            <CameraOff className="h-5 w-5" />
          ) : (
            <Camera className="h-5 w-5" />
          )}
        </button>
      </div>
    </div>
  );
}
