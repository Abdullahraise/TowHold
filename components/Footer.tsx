export default function Footer() {
  return (
    <footer className="border-t border-border px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-lg font-extrabold text-primary">TowHold</p>
        <p className="mt-1 text-sm text-muted">Built for Chennai Riders</p>

        <div className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">
            Coverage
          </p>
          <p className="mt-3 text-sm text-muted">Available across Chennai</p>
        </div>

        <p className="mt-8 text-xs text-muted/70">Emergency use only.</p>
      </div>
    </footer>
  );
}
