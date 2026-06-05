import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="not-found">
      <p className="kicker"><span>404</span> Route not found</p>
      <h1>This system path doesn&apos;t exist.</h1>
      <p>The page may have moved, or the project slug may be incorrect.</p>
      <Link className="button button-primary" href="/"><ArrowLeft size={16} /> Return home</Link>
    </main>
  );
}
