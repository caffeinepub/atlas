import React from "react";

interface ATLAsLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function ATLAsLogo({ size = "md", className = "" }: ATLAsLogoProps) {
  const sizeConfig = {
    sm: { cls: "text-xl", tracking: "-0.02em" },
    md: { cls: "text-2xl", tracking: "-0.025em" },
    lg: { cls: "text-[2.75rem] leading-none", tracking: "-0.035em" },
  };

  const cfg = sizeConfig[size];

  return (
    <span
      className={`font-display font-bold select-none inline-flex items-baseline ${cfg.cls} ${className}`}
      style={{
        fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
        letterSpacing: cfg.tracking,
      }}
    >
      <span className="text-foreground" style={{ fontWeight: 700 }}>
        ATL
      </span>
      <span
        style={{
          fontWeight: 300,
          fontStyle: "italic",
          background:
            "linear-gradient(135deg, oklch(0.82 0.19 192) 0%, oklch(0.68 0.20 200) 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        As
      </span>
    </span>
  );
}
