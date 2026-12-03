// Hono logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMzMCI+PHRpdGxlPkhvbm88L3RpdGxlPjxwYXRoIGZpbGw9IiNmZjViMTEiIGQ9Ik0xMzQuMTI5LjAyOXExLjMxNS0uMTcgMi4zMTkuNjYyYTEyNTYgMTI1NiAwIDAgMSA2OS41NzMgOTMuNDI3cTI0LjE0MSAzNi4zNDYgNDEuMDgyIDc2Ljg2MiAyNy4wNTUgNzIuMTYyLTI4LjE2IDEyNS41NjQtNDguMzEzIDQwLjgzLTExMS4zMTggMzEuODA1LTc1LjMxMi0xNS4zNTUtMTAyLjM3My04Ny4xMzNRLTEuNzk2IDIxNy44NS42MTQgMTkzLjUxcTQuMDE0LTQxLjg5NiAxOS44NzgtODAuODM4IDYuNjEtMTUuODg4IDE3LjIyOC0yOS4xNTRhMzgyIDM4MiAwIDAgMSAxNi41NjUgMjEuMjAzcTMuNjYgMy44MjUgNy42MiA3LjI4OVE5Mi4xMzggNTIuMDEzIDEzNC4xMy4wMjkiIG9wYWNpdHk9Ii45OTMiLz48cGF0aCBmaWxsPSIjZmY5NzU4IiBkPSJNMTI5LjQ5IDUzLjdxMzYuNDcgNDIuMyA2NS45MyA5MC4xMTRhMTg3LjMgMTg3LjMgMCAwIDEgMTUuMjQgMzMuMTNxMTIuNTA3IDQ5LjIwNi0yNi44MzYgODEuMTY5LTM4LjA1IDI2Ljc3NC04My40ODggMTUuOTAyLTQ4Ljk5OS0xNS4yMDUtNTYuNjUzLTY1LjkyOS0xLjg1Ny0xNS45OTMgMy4zMTQtMzEuMTQyYTIyNS40IDIyNS40IDAgMCAxIDE3Ljg5LTM1Ljc4bDE5Ljg3OC0yOS4xNTVhNTUxMCA1NTEwIDAgMCAwIDQ0LjcyNi01OC4zMSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuNDQ1LjAwMmE0NS41IDQ1LjUgMCAwIDAtNS4yNTIgOC4xNDYgOSA5IDAgMCAxLS41NTUtLjUzIDI4IDI4IDAgMCAwLTEuMjA1LTEuNTQyIDguOCA4LjggMCAwIDAtMS4yNTEgMi4xMiAyMC43IDIwLjcgMCAwIDAtMS40NDggNS44OCA4LjkgOC45IDAgMCAwIC4zMzggMy40NjhxMS45NjggNS4yMiA3LjQ0NSA2LjMzNyA0LjU4My42NTcgOC4wOTctMi4zMTIgNC4wMTUtMy44ODUgMi4wNDctOS4xMzJhMzMuMyAzMy4zIDAgMCAwLTIuOTg4LTUuNTlBOTEgOTEgMCAwIDAgMTIuNjE1LjA1M2EuMjIuMjIgMCAwIDAtLjE3LS4wNTFtLS4zMzYgMy45MDZhNTEgNTEgMCAwIDEgNC43OTQgNi41NTJxLjY3MiAxLjE1IDEuMTA4IDIuNDEuOTEgMy41NzktMS45NTEgNS45MDQtMi43NjggMS45NDctNi4wNzIgMS4xNTYtMy41NjQtMS4xMDUtNC4xMjEtNC43OTRhNS4xIDUuMSAwIDAgMSAuMjQyLTIuMjY2cS41MzYtMS4zNjEgMS4zLTIuNjAxbDEuNDQ2LTIuMTIxYTM5NyAzOTcgMCAwIDAgMy4yNTQtNC4yNCIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type HonoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Hono, brand colour #E36002. */
export function HonoLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Hono", style, ...props }: HonoLogoProps) {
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

export default HonoLogo;
