import { MapPin, UserCheck, Wrench } from "lucide-react";

const STEPS = [
  {
    icon: MapPin,
    title: "Share Your Location",
    description:
      "Tell us what happened and share your live location in one tap.",
  },
  {
    icon: UserCheck,
    title: "Nearest Assistance Partner Assigned",
    description:
      "Based on your issue, TowHold dispatches the nearest suitable assistance partner such as a roadside mechanic or transport partner.",
  },
  {
    icon: Wrench,
    title: "Approve Estimate → Service → Pay",
    description:
      "The partner diagnoses the issue, shares an estimate, and starts work only after you approve it.",
  },
];

export default function HowItWorks() {
  return (
    <section className="px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-2xl font-bold sm:text-3xl">How It Works</h2>
        <p className="mt-1 text-sm text-muted">
          From SOS to service, in three simple steps.
        </p>

        <div className="mt-6 space-y-3">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="flex gap-4 rounded-2xl border border-border bg-card shadow-card p-4"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                  <Icon className="h-5 w-5 text-primary" strokeWidth={2.2} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted">
                    Step {index + 1}
                  </p>
                  <h3 className="mt-0.5 font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {step.description}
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
