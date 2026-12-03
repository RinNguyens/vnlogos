// Rackspace logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPnJhY2tzcGFjZTwvdGl0bGU+PHBhdGggZmlsbD0iI2VhMDAwMCIgZD0iTTAgMGgyNTZ2MjU2SDB6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0ibTEyOC40NTMgODguMzA1IDYuMTY1LTMyLjQ0N2gtMzguMDlMNjguMjAxIDIwNC44aDQzLjI1NWwxMS42OC02MS40MWM2Ljg4Ny0zNi4yMTMgMjcuNjYzLTUwLjcwNCA1Ny4yMy00Ni4yM2w4LjQ0Ni00NC40MjZjLTI1LjY3OC0yLjM2Ni00OS45OSAxMS45NjEtNjAuMzYgMzUuNTcxeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48ZGVmcz48bWFzayBpZD0icmFja3NwYWNlLW1vbm8tY3V0IiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIiB4PSIwIiB5PSIwIiB3aWR0aD0iMjU2IiBoZWlnaHQ9IjI1NiI+PGcgZmlsbD0iIzAwMCI+PHRpdGxlPnJhY2tzcGFjZTwvdGl0bGU+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTAgMGgyNTZ2MjU2SDB6Ii8+PHBhdGggZmlsbD0iIzAwMCIgZD0ibTEyOC40NTMgODguMzA1IDYuMTY1LTMyLjQ0N2gtMzguMDlMNjguMjAxIDIwNC44aDQzLjI1NWwxMS42OC02MS40MWM2Ljg4Ny0zNi4yMTMgMjcuNjYzLTUwLjcwNCA1Ny4yMy00Ni4yM2w4LjQ0Ni00NC40MjZjLTI1LjY3OC0yLjM2Ni00OS45OSAxMS45NjEtNjAuMzYgMzUuNTcxeiIvPjwvZz48L21hc2s+PC9kZWZzPjxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSIyNTYiIGhlaWdodD0iMjU2IiBmaWxsPSJjdXJyZW50Q29sb3IiIG1hc2s9InVybCgjcmFja3NwYWNlLW1vbm8tY3V0KSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type RackspaceLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Rackspace, brand colour #EA0000. */
export function RackspaceLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Rackspace", style, ...props }: RackspaceLogoProps) {
  if (variant === "mono") {
    return (
      <span
        role="img"
        aria-label={alt}
        style={{ display: "inline-block", width: size, height: size, flex: "none", backgroundColor: color, WebkitMask: mono, mask: mono, ...style }}
        {...(props as object)}
      />
    );
  }
  return (
    <img
      src={icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default RackspaceLogo;
