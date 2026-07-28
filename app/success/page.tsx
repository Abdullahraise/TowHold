import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "SOS Sent | TowHold",
  description: "Your TowHold SOS request is ready to send on WhatsApp.",
  robots: { index: false, follow: false },
};

export default function SuccessPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-success/10">
        <CheckCircle2 className="h-11 w-11 text-success" strokeWidth={2.2} />
      </div>

      <h1 className="mt-6 text-3xl font-extrabold sm:text-4xl">
        SOS Request Ready
      </h1>

      <p className="mt-3 max-w-sm text-base text-muted sm:text-lg">
        Please press <span className="font-semibold text-white">SEND</span>{" "}
        in WhatsApp.
      </p>
      <p className="mt-1 max-w-sm text-base text-muted sm:text-lg">
        Keep your phone available. Our dispatch team will contact you
        shortly.
      </p>

      <a
        href="/"
        className="mt-10 inline-flex items-center justify-center rounded-2xl border border-border bg-card px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-primary"
      >
        Back to TowHold
      </a>
    </main>
  );
}
