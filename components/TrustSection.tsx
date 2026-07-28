import { Zap, MapPinned, Handshake, ShieldCheck } from "lucide-react";

const TRUST_POINTS = [
  {
    icon: Zap,
    title: "Fast Response",
    description:
      "We quickly connect you with the nearest available assistance partner.",
  },
  {
    icon: MapPinned,
    title: "Live Location",
    description:
      "Share your location securely so help can find you faster.",
  },
  {
    icon: Handshake,
    title: "Transparent Process",
    description: "You'll receive an estimate before any repair work begins.",
  },
  {
    icon: ShieldCheck,
    title: "No Surprise Repairs",
    description: "You decide whether to proceed after diagnosis.",
  },
];

export default function TrustSection() {
  return (
    <section className="px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-2xl font-bold sm:text-3xl">
          Why Riders Trust TowHold
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {TRUST_POINTS.map((point) => {
            const Icon = point.icon;
            return (
              <div
                key={point.title}
                className="flex gap-4 rounded-2xl border border-border bg-card shadow-card p-4"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                  <Icon className="h-5 w-5 text-primary" strokeWidth={2.2} />
                </div>
                <div>
                  <h3 className="font-bold text-white">{point.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {point.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
