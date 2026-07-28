"use client";

import { LocateFixed, CheckCircle2, AlertTriangle, Loader2 } from "lucide-react";
import { LocationStatus } from "@/lib/types";

interface LocationSectionProps {
  status: LocationStatus;
  area: string;
  onShareLocation: () => void;
  hasError: boolean;
}

export default function LocationSection({
  status,
  area,
  onShareLocation,
  hasError,
}: LocationSectionProps) {
  return (
    <section id="location-section" className="px-4 py-4 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-3 text-sm font-semibold text-muted">
          Your Location
        </h2>

        <button
          type="button"
          onClick={onShareLocation}
          disabled={status === "loading"}
          aria-live="polite"
          className={`flex w-full items-center justify-center gap-2 rounded-2xl border px-4 py-4 text-base font-bold transition-colors active:scale-[0.98] disabled:opacity-70 ${
            status === "success"
              ? "border-success bg-success/10 text-success"
              : "border-primary bg-card text-primary hover:bg-primary/10"
          }`}
        >
          {status === "loading" && (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Locating you...
            </>
          )}
          {status === "success" && (
            <>
              <CheckCircle2 className="h-5 w-5" />
              Location Captured ✓
            </>
          )}
          {(status === "idle" || status === "error") && (
            <>
              <LocateFixed className="h-5 w-5" />
              Share My Location
            </>
          )}
        </button>

        {status === "success" && area && (
          <p className="mt-2 text-center text-sm text-muted">Near {area}</p>
        )}

        {status === "error" && (
          <p
            role="alert"
            className="mt-3 flex items-start gap-2 rounded-xl border border-primary/40 bg-primary/5 px-3 py-2 text-sm text-primary"
          >
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            We need your location to send help. Please allow location access
            and try again.
          </p>
        )}

        {hasError && status !== "error" && (
          <p role="alert" className="mt-3 text-sm font-medium text-primary">
            Please share your location so help can reach you.
          </p>
        )}
      </div>
    </section>
  );
}
