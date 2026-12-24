import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="guide not-found">
      <div className="hero" style={{ minHeight: "100vh" }}>
        <div className="hero-inner">
          <h1>
            Page <span className="italic-accent">not found</span>
          </h1>
          <p className="lede">Looks like this page wandered off into the desert.</p>
          <Link href="/" className="btn" style={{ display: "inline-flex" }}>
            <ArrowRight />
            Back to the guide
          </Link>
        </div>
      </div>
    </div>
  );
}
