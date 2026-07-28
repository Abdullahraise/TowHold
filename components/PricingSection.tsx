import { Search, MessageCircle, CheckCircle2, CreditCard } from "lucide-react";

const PRICING_STEPS = [
  {
    icon: Search,
    title: "Diagnosis First",
    description: "Your bike is inspected before any repair begins.",
  },
  {
    icon: MessageCircle,
    title: "Price Confirmation",
    description:
      "The service partner explains the issue and provides an estimate before starting any work.",
  },
  {
    icon: CheckCircle2,
    title: "Your Approval",
    description: "No repair is performed without your approval.",
  },
  {
    icon: CreditCard,
    title: "Pay After Service",
    description: "Pay the service partner only after the work is completed.",
  },
];

export default function PricingSection() {
  return (
    <section className="px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-2xl font-bold sm:text-3xl">
          Transparent Pricing
        </h2>
        <p className="mt-1 text-sm text-muted">
          No hidden charges. No surprise repairs.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {PRICING_STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="flex flex-col gap-3 rounded-2xl border border-border bg-card shadow-card p-4"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                  <Icon className="h-5 w-5 text-primary" strokeWidth={2.2} />
                </div>
                <div>
                  <h3 className="text-sm font-bold leading-tight text-white">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-4 rounded-2xl border border-border bg-card shadow-card p-5">
          <h3 className="font-bold text-white">How Pricing Works</h3>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
            <li>
              TowHold connects you with nearby roadside assistance partners.
            </li>
            <li>
              Repair charges depend on the issue, labour required, travel
              distance (if applicable), and any spare parts needed.
            </li>
            <li>
              Any replacement parts will be billed separately by the service
              partner.
            </li>
            <li>You will always receive an estimate before repair work begins.</li>
            <li>TowHold does not artificially inflate repair costs.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
