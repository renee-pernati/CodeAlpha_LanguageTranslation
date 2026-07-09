import { Link } from "react-router-dom";
import { Compass } from "lucide-react";

export function NotFoundPage() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 px-5 pt-24 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-flow-gradient-soft">
        <Compass size={26} className="text-flow-cyan" />
      </div>
      <h1 className="font-display text-2xl font-bold">Page not found</h1>
      <p className="text-sm text-muted">
        This page got lost in translation. Let's get you back to familiar territory.
      </p>
      <Link to="/" className="btn-primary mt-2">
        Back to LinguaFlow AI
      </Link>
    </div>
  );
}
