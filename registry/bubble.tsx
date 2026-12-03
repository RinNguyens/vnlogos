// Bubble logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3NiI+PHRpdGxlPkJ1YmJsZTwvdGl0bGU+PHBhdGggZmlsbD0iIzI2MjYyNiIgZD0iTTE1Ni42ODggNzEuNTNjLTI0Ljc2IDAtNDkuMTY0IDEwLjYzLTY3Ljc5NSAzMS41MjlWMEg1Mi4wMjR2MTczLjUxOWMwIDU2LjMyNiA0NS42NjEgMTAxLjk4OCAxMDEuOTg4IDEwMS45ODhTMjU2IDIyOS44NDUgMjU2IDE3My41MTkgMjEzLjAxNCA3MS41MzEgMTU2LjY4OCA3MS41MzFtLTIuNjc2IDE2NC42OTRjLTM0LjYzMiAwLTYyLjcwNy0yOC4wNzUtNjIuNzA3LTYyLjcwNnMyOC4wNzUtNjIuNzA3IDYyLjcwNy02Mi43MDdjMzQuNjMxIDAgNjIuNzA2IDI4LjA3NSA2Mi43MDYgNjIuNzA3cy0yOC4wNzUgNjIuNzA2LTYyLjcwNiA2Mi43MDYiLz48cGF0aCBmaWxsPSIjMDBmIiBkPSJNMjUuMjIgMjI1LjA2NmMtMTMuOTMgMC0yNS4yMiAxMS4yOTItMjUuMjIgMjUuMjJzMTEuMjkxIDI1LjIyIDI1LjIyIDI1LjIyIDI1LjIyLTExLjI5MiAyNS4yMi0yNS4yMi0xMS4yOTEtMjUuMjItMjUuMjItMjUuMjIiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3NiI+PHRpdGxlPkJ1YmJsZTwvdGl0bGU+PHBhdGggZmlsbD0iI2ZmZmZmZiIgZD0iTTE1Ni42ODggNzEuNTNjLTI0Ljc2IDAtNDkuMTY0IDEwLjYzLTY3Ljc5NSAzMS41MjlWMEg1Mi4wMjR2MTczLjUxOWMwIDU2LjMyNiA0NS42NjEgMTAxLjk4OCAxMDEuOTg4IDEwMS45ODhTMjU2IDIyOS44NDUgMjU2IDE3My41MTkgMjEzLjAxNCA3MS41MzEgMTU2LjY4OCA3MS41MzFtLTIuNjc2IDE2NC42OTRjLTM0LjYzMiAwLTYyLjcwNy0yOC4wNzUtNjIuNzA3LTYyLjcwNnMyOC4wNzUtNjIuNzA3IDYyLjcwNy02Mi43MDdjMzQuNjMxIDAgNjIuNzA2IDI4LjA3NSA2Mi43MDYgNjIuNzA3cy0yOC4wNzUgNjIuNzA2LTYyLjcwNiA2Mi43MDYiLz48cGF0aCBmaWxsPSIjM2QzZGZmIiBkPSJNMjUuMjIgMjI1LjA2NmMtMTMuOTMgMC0yNS4yMiAxMS4yOTItMjUuMjIgMjUuMjJzMTEuMjkxIDI1LjIyIDI1LjIyIDI1LjIyIDI1LjIyLTExLjI5MiAyNS4yMi0yNS4yMi0xMS4yOTEtMjUuMjItMjUuMjItMjUuMjIiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3NiI+PHRpdGxlPkJ1YmJsZTwvdGl0bGU+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTU2LjY4OCA3MS41M2MtMjQuNzYgMC00OS4xNjQgMTAuNjMtNjcuNzk1IDMxLjUyOVYwSDUyLjAyNHYxNzMuNTE5YzAgNTYuMzI2IDQ1LjY2MSAxMDEuOTg4IDEwMS45ODggMTAxLjk4OFMyNTYgMjI5Ljg0NSAyNTYgMTczLjUxOSAyMTMuMDE0IDcxLjUzMSAxNTYuNjg4IDcxLjUzMW0tMi42NzYgMTY0LjY5NGMtMzQuNjMyIDAtNjIuNzA3LTI4LjA3NS02Mi43MDctNjIuNzA2czI4LjA3NS02Mi43MDcgNjIuNzA3LTYyLjcwN2MzNC42MzEgMCA2Mi43MDYgMjguMDc1IDYyLjcwNiA2Mi43MDdzLTI4LjA3NSA2Mi43MDYtNjIuNzA2IDYyLjcwNiIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTI1LjIyIDIyNS4wNjZjLTEzLjkzIDAtMjUuMjIgMTEuMjkyLTI1LjIyIDI1LjIyczExLjI5MSAyNS4yMiAyNS4yMiAyNS4yMiAyNS4yMi0xMS4yOTIgMjUuMjItMjUuMjItMTEuMjkxLTI1LjIyLTI1LjIyLTI1LjIyIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type BubbleLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Bubble, brand colour #0000FF. */
export function BubbleLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Bubble", style, ...props }: BubbleLogoProps) {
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
      src={variant === "dark" ? dark : icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default BubbleLogo;
