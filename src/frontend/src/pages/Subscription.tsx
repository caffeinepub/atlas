import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check, Crown, Sparkles, Zap } from "lucide-react";
import { toast } from "sonner";

const tiers = [
  {
    id: "free",
    name: "Free",
    price: "$0",
    period: "/mo",
    icon: Zap,
    description: "Get started on ATLAs",
    current: true,
    gradient:
      "linear-gradient(160deg, oklch(0.135 0.011 258) 0%, oklch(0.105 0.008 268) 100%)",
    borderColor: "oklch(0.22 0.015 260)",
    iconColor: "oklch(0.74 0.19 195)",
    features: [
      "Post to Feed",
      "Explore & Discover",
      "Direct Messages",
      "Basic notifications",
      "Join up to 3 categories",
    ],
    missingFeatures: [
      "Live streaming",
      "Shorts creation",
      "Analytics",
      "Priority support",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    price: "$9.99",
    period: "/mo",
    icon: Sparkles,
    description: "For creators who mean business",
    current: false,
    highlighted: true,
    gradient:
      "linear-gradient(160deg, oklch(0.18 0.025 195) 0%, oklch(0.12 0.018 200) 100%)",
    borderColor: "oklch(0.74 0.19 195 / 0.4)",
    glowColor: "oklch(0.74 0.19 195 / 0.2)",
    iconColor: "oklch(0.82 0.19 192)",
    features: [
      "Everything in Free",
      "Go Live (unlimited)",
      "Create & post Shorts",
      "Advanced analytics",
      "All categories",
      "Verified badge",
      "Priority support",
    ],
    missingFeatures: ["Custom branding", "API access"],
  },
  {
    id: "premium",
    name: "Premium",
    price: "$19.99",
    period: "/mo",
    icon: Crown,
    description: "For power users and organizations",
    current: false,
    gradient:
      "linear-gradient(160deg, oklch(0.18 0.028 65) 0%, oklch(0.12 0.02 60) 100%)",
    borderColor: "oklch(0.8 0.16 65 / 0.35)",
    glowColor: "oklch(0.8 0.16 65 / 0.15)",
    iconColor: "oklch(0.84 0.17 68)",
    features: [
      "Everything in Pro",
      "Custom branding",
      "API access",
      "Multi-account management",
      "White-glove onboarding",
      "Dedicated account manager",
      "SLA guarantee",
    ],
    missingFeatures: [],
  },
];

export function Subscription() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="text-center mb-10">
        <h1
          className="font-display text-3xl font-bold mb-2"
          style={{ fontFamily: "'Bricolage Grotesque', system-ui, sans-serif" }}
        >
          Choose Your Plan
        </h1>
        <p className="text-muted-foreground">
          Unlock the full potential of ATLAs
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {tiers.map((tier) => {
          const Icon = tier.icon;
          return (
            <div
              key={tier.id}
              data-ocid={`subscription.${tier.id}.card`}
              className="relative rounded-2xl border p-5 flex flex-col transition-all duration-300"
              style={{
                background: tier.gradient,
                borderColor: tier.borderColor,
                boxShadow: tier.glowColor
                  ? `0 0 32px ${tier.glowColor}, 0 2px 16px oklch(0 0 0 / 0.4)`
                  : "0 2px 16px oklch(0 0 0 / 0.4)",
              }}
            >
              {tier.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge
                    className="text-xs font-semibold px-3 py-0.5"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.8 0.19 195) 0%, oklch(0.68 0.2 200) 100%)",
                      color: "oklch(0.06 0.01 200)",
                      border: "none",
                    }}
                  >
                    Most Popular
                  </Badge>
                </div>
              )}

              {tier.current && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge
                    variant="outline"
                    className="text-xs font-semibold px-3 py-0.5 border-border"
                  >
                    Current Plan
                  </Badge>
                </div>
              )}

              <div className="flex items-center gap-3 mb-4">
                <div
                  className="p-2.5 rounded-xl"
                  style={{
                    background: `${tier.iconColor}20`,
                    border: `1px solid ${tier.iconColor}30`,
                  }}
                >
                  <Icon className="h-5 w-5" style={{ color: tier.iconColor }} />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">{tier.name}</h3>
                  <p className="text-xs text-muted-foreground">
                    {tier.description}
                  </p>
                </div>
              </div>

              <div className="mb-5">
                <span
                  className="text-4xl font-bold"
                  style={{ color: tier.iconColor }}
                >
                  {tier.price}
                </span>
                <span className="text-sm text-muted-foreground">
                  {tier.period}
                </span>
              </div>

              <div className="flex-1 space-y-2 mb-5">
                {tier.features.map((feat) => (
                  <div key={feat} className="flex items-center gap-2">
                    <div
                      className="h-4 w-4 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{
                        background: `${tier.iconColor}25`,
                      }}
                    >
                      <Check
                        className="h-2.5 w-2.5"
                        style={{ color: tier.iconColor }}
                      />
                    </div>
                    <span className="text-sm text-foreground/90">{feat}</span>
                  </div>
                ))}
                {tier.missingFeatures.map((feat) => (
                  <div
                    key={feat}
                    className="flex items-center gap-2 opacity-40"
                  >
                    <div className="h-4 w-4 rounded-full border border-border flex-shrink-0" />
                    <span className="text-sm text-muted-foreground line-through">
                      {feat}
                    </span>
                  </div>
                ))}
              </div>

              <Button
                data-ocid={`subscription.${tier.id}.button`}
                disabled={tier.current}
                onClick={() => {
                  if (!tier.current) {
                    toast.info("Coming soon — payments are on the roadmap!");
                  }
                }}
                className={`w-full h-9 text-sm font-semibold ${
                  tier.current
                    ? "bg-muted text-muted-foreground cursor-not-allowed"
                    : tier.highlighted
                      ? "btn-gradient text-primary-foreground"
                      : "border border-border hover:border-primary/40 hover:bg-primary/10 bg-transparent text-foreground"
                }`}
              >
                {tier.current ? "Active" : `Upgrade to ${tier.name}`}
              </Button>
            </div>
          );
        })}
      </div>

      <p className="text-center text-xs text-muted-foreground mt-8">
        All plans include access to the ATLAs community. Cancel anytime.
      </p>
    </div>
  );
}
