export function Footer() {
  return (
    <footer className="border-t border-border/70 bg-primary text-primary-foreground">
      <div className="container flex flex-col items-center gap-2 py-10 text-center">
        <p className="font-serif text-lg font-semibold">Legacy Stenography</p>
        <p className="text-sm text-primary-foreground/75">
          Your Stories. Their Words. A Legacy Preserved Forever.
        </p>
        <p className="mt-4 text-xs text-primary-foreground/60">
          &copy; {new Date().getFullYear()} Legacy Stenography. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
