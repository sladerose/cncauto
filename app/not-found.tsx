export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <p className="text-accent text-xs font-semibold tracking-widest uppercase mb-4">404</p>
        <h1 className="text-4xl font-bold text-foreground mb-4">Page not found</h1>
        <p className="text-muted text-lg mb-8">
          This page does not exist. Let us point you in the right direction.
        </p>
        <a
          href="/"
          className="inline-block bg-accent hover:bg-accent-dark text-white font-semibold px-8 py-3.5 rounded-xl transition-colors"
        >
          Back to Home
        </a>
      </div>
    </div>
  );
}
