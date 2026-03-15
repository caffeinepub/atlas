import { Button } from "@/components/ui/button";
import { Globe, Loader2, Users, Zap } from "lucide-react";
import React from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { ATLAsLogo } from "./ATLAsLogo";

export function LoginPage() {
  const { login, loginStatus } = useInternetIdentity();
  const isLoggingIn = loginStatus === "logging-in";

  const features = [
    { icon: Globe, text: "Connect with the decentralized world" },
    { icon: Users, text: "Follow and be followed by curious minds" },
    { icon: Zap, text: "Share thoughts, moments, and ideas" },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Multi-layer atmospheric background */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        {/* Primary aurora — top center */}
        <div
          className="absolute"
          style={{
            top: "-20%",
            left: "50%",
            transform: "translateX(-50%)",
            width: "700px",
            height: "700px",
            background:
              "radial-gradient(ellipse, oklch(0.74 0.19 195 / 0.12) 0%, transparent 65%)",
            filter: "blur(40px)",
          }}
        />
        {/* Secondary aurora — bottom right */}
        <div
          className="absolute"
          style={{
            bottom: "-10%",
            right: "-5%",
            width: "500px",
            height: "500px",
            background:
              "radial-gradient(ellipse, oklch(0.80 0.16 65 / 0.08) 0%, transparent 65%)",
            filter: "blur(50px)",
          }}
        />
        {/* Tertiary — bottom left */}
        <div
          className="absolute"
          style={{
            bottom: "15%",
            left: "-10%",
            width: "400px",
            height: "400px",
            background:
              "radial-gradient(ellipse, oklch(0.65 0.18 280 / 0.06) 0%, transparent 65%)",
            filter: "blur(60px)",
          }}
        />
        {/* Subtle grid overlay */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(oklch(0.74 0.19 195 / 0.025) 1px, transparent 1px),
              linear-gradient(90deg, oklch(0.74 0.19 195 / 0.025) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
            maskImage:
              "radial-gradient(ellipse 80% 80% at 50% 50%, black 0%, transparent 100%)",
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-sm animate-slide-up">
        {/* Logo block */}
        <div className="text-center mb-10">
          <div className="inline-block mb-5">
            <ATLAsLogo size="lg" className="text-glow-cyan" />
          </div>
          <h1
            className="text-foreground font-display font-semibold mb-2"
            style={{ fontSize: "1.2rem", letterSpacing: "-0.02em" }}
          >
            The social layer of the internet
          </h1>
          <p className="text-muted-foreground text-sm tracking-wide">
            Decentralized. Open. Yours.
          </p>
        </div>

        {/* Card */}
        <div
          className="rounded-2xl p-6 card-shadow space-y-6"
          style={{
            background:
              "linear-gradient(160deg, oklch(0.135 0.011 258) 0%, oklch(0.105 0.008 268) 100%)",
            border: "1px solid oklch(0.20 0.013 263)",
          }}
        >
          <div className="space-y-3">
            {features.map((f) => (
              <div key={f.text} className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                  style={{
                    background: "oklch(0.74 0.19 195 / 0.12)",
                    border: "1px solid oklch(0.74 0.19 195 / 0.2)",
                  }}
                >
                  <f.icon className="h-4 w-4 text-primary" />
                </div>
                <span className="text-sm text-muted-foreground">{f.text}</span>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => login()}
            data-ocid="login.primary_button"
            disabled={isLoggingIn}
            className="btn-gradient w-full text-primary-foreground font-semibold rounded-xl h-11 flex items-center justify-center gap-2 text-sm disabled:opacity-60 disabled:cursor-not-allowed animate-pulse-glow"
          >
            {isLoggingIn ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Connecting...
              </>
            ) : (
              "Sign in to ATLAs"
            )}
          </button>

          <p className="text-center text-xs text-muted-foreground">
            Powered by Internet Identity — no passwords, no tracking.
          </p>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-6">
          © {new Date().getFullYear()}. Built with ❤️ using{" "}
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
    </div>
  );
}
