import { WildflowerSprig } from "@/components/decorative/WildflowerSprig";

// A single wildflower sprig that sways gently from its stem base, as if in a
// light breeze. Used sparingly (one flanking pair) so a few flowers feel
// alive without the page becoming busy. The sway is disabled under
// prefers-reduced-motion by the global rule in globals.css.
export function SwayingSprig({
  className = "",
  delay = 0,
  flip = false,
}: {
  className?: string;
  delay?: number;
  flip?: boolean;
}) {
  return (
    <div
      className={`origin-bottom animate-sway ${flip ? "-scale-x-100" : ""} ${className}`}
      style={{ animationDelay: `${delay}s` }}
      aria-hidden="true"
    >
      <WildflowerSprig />
    </div>
  );
}
