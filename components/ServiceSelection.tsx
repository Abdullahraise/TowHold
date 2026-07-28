"use client";

import { Check } from "lucide-react";
import { SERVICE_OPTIONS } from "@/lib/services";

interface ServiceSelectionProps {
  selectedId: string | null;
  onSelect: (id: string) => void;
  hasError: boolean;
  otherDescription: string;
  onOtherDescriptionChange: (value: string) => void;
}

export default function ServiceSelection({
  selectedId,
  onSelect,
  hasError,
  otherDescription,
  onOtherDescriptionChange,
}: ServiceSelectionProps) {
  return (
    <section id="service-selection" className="px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-2xl font-bold sm:text-3xl">What happened?</h2>
        <p className="mt-1 text-sm text-muted">
          Select the issue that best describes your situation.
        </p>

        <div
          role="radiogroup"
          aria-label="What happened"
          aria-required="true"
          className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3"
        >
          {SERVICE_OPTIONS.map((service) => {
            const isSelected = selectedId === service.id;
            return (
              <button
                key={service.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelect(service.id)}
                className={`group relative flex min-h-[104px] flex-col items-center justify-center gap-2 rounded-2xl border bg-card px-3 py-4 text-center transition-all active:scale-[0.97] ${
                  isSelected
                    ? "border-primary shadow-glow"
                    : "border-border hover:border-primary/50"
                }`}
              >
                {isSelected && (
                  <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary">
                    <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} />
                  </span>
                )}
                <span className="text-3xl" aria-hidden="true">
                  {service.emoji}
                </span>
                <span className="text-sm font-semibold leading-tight text-white">
                  {service.label}
                </span>
              </button>
            );
          })}
        </div>

        {selectedId === "others" && (
          <div className="mt-4">
            <label
              htmlFor="other-description"
              className="mb-2 block text-sm font-semibold text-muted"
            >
              Briefly describe the issue (Optional)
            </label>
            <textarea
              id="other-description"
              rows={2}
              value={otherDescription}
              onChange={(event) => onOtherDescriptionChange(event.target.value)}
              placeholder="e.g. Chain came off, need help"
              className="w-full resize-none rounded-2xl border border-border bg-card px-4 py-3 text-base text-white placeholder:text-muted/60 outline-none transition-colors focus:border-primary"
            />
          </div>
        )}

        {hasError && (
          <p role="alert" className="mt-3 text-sm font-medium text-primary">
            Please select what happened so we can send the right help.
          </p>
        )}
      </div>
    </section>
  );
}
