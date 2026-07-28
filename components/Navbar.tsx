import Image from "next/image";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2">
          <Image
            src="/logo-icon.png"
            alt="TowHold"
            width={32}
            height={32}
            className="h-8 w-8 shrink-0 rounded-md sm:h-9 sm:w-9"
            priority
          />
          <span className="text-xl font-extrabold tracking-tight text-primary sm:text-2xl">
            TowHold
          </span>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
          </span>
          <span className="text-xs font-medium text-muted sm:text-sm">
            24×7 Dispatch
          </span>
        </div>
      </div>
    </header>
  );
}
