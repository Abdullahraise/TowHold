"use client";

interface BikeModelInputProps {
  value: string;
  onChange: (value: string) => void;
}

export default function BikeModelInput({
  value,
  onChange,
}: BikeModelInputProps) {
  return (
    <section className="px-4 py-4 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <label
          htmlFor="bike-model"
          className="mb-2 block text-sm font-semibold text-muted"
        >
          Bike Model (Optional)
        </label>
        <input
          id="bike-model"
          type="text"
          inputMode="text"
          autoComplete="off"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Honda Activa 6G"
          className="w-full rounded-2xl border border-border bg-card px-4 py-4 text-base text-white placeholder:text-muted/60 outline-none transition-colors focus:border-primary"
        />
      </div>
    </section>
  );
}
