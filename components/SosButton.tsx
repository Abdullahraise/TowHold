"use client";

import { TriangleAlert, Loader2 } from "lucide-react";

interface SosButtonProps {
  onSubmit: () => void;
  isSubmitting: boolean;
}

export default function SosButton({ onSubmit, isSubmitting }: SosButtonProps) {
  return (
    <div className="sticky bottom-0 z-40 border-t border-border bg-bg/95 px-4 py-3 backdrop-blur-md sm:px-6">
      <div className="mx-auto max-w-3xl">
        <button
          type="button"
          onClick={onSubmit}
          disabled={isSubmitting}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary py-4 text-lg font-extrabold text-white shadow-glow-lg transition-colors hover:bg-primary-hover active:scale-[0.98] disabled:opacity-80 sm:animate-pulse-sos"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-6 w-6 animate-spin" />
              Preparing SOS...
            </>
          ) : (
            <>
              <TriangleAlert className="h-6 w-6" />
              SEND SOS ON WHATSAPP
            </>
          )}
        </button>
      </div>
    </div>
  );
}
