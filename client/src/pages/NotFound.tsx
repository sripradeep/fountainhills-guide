import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-cream font-body text-center px-4">
      <div>
        <h1 className="font-display text-4xl font-bold text-foreground mb-3">Page not found</h1>
        <p className="text-muted-foreground mb-6">Looks like this page wandered off into the desert.</p>
        <Link href="/" className="inline-flex items-center gap-2 bg-copper text-white font-body font-bold px-6 py-3 rounded-full">
          Back to the guide
        </Link>
      </div>
    </div>
  );
}
