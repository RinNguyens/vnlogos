// LaunchDarkly logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkxhdW5jaERhcmtseTwvdGl0bGU+PHBhdGggZD0iTTEyOS44NjUgMjU1LjMwNmE1LjY0IDUuNjQgMCAwIDEtNS4wNzMtMy4xNTcgNS4zNiA1LjM2IDAgMCAxIC41MDctNS42MzdsNTkuOTgtODIuNTg0LTEwNS4wMiA0Mi44OTlhNS44IDUuOCAwIDAgMS0yLjI1NS40NzkgNS42NCA1LjY0IDAgMCAxLTUuMzg0LTQuMDU5IDUuNDEgNS40MSAwIDAgMSAyLjMxMS02LjE3Mmw5Mi4zNjUtNTQuNTQtMTYyLjYzMi05LjM1N2E1LjYzNyA1LjYzNyAwIDAgMSAwLTExLjEwNmwxNjIuNzE3LTkuMzMtOTIuMzkzLTU0LjUzOGE1LjQxIDUuNDEgMCAwIDEtMi4zMTEtNi4xNzMgNS42NCA1LjY0IDAgMCAxIDUuMzU1LTQuMDU5IDUuMiA1LjIgMCAwIDEgMi4yNTUuNTA3bDEwNS4wNDggNDIuOTU1LTU5Ljk4LTgyLjU1NWE1LjM2IDUuMzYgMCAwIDEtLjUwNy01LjYzOEE1LjY0IDUuNjQgMCAwIDEgMTI5Ljg5NCAwYzEuNDguMDEgMi44OTQuNjIgMy45MTcgMS42OTFMMjUzLjM0NyAxMjEuMmE5LjA3NiA5LjA3NiAwIDAgMSAwIDEyLjgyNEwxMzMuNzU1IDI1My42NzJhNS40NCA1LjQ0IDAgMCAxLTMuODkgMS42MzQiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkxhdW5jaERhcmtseTwvdGl0bGU+PHBhdGggZD0iTTEyOS44NjUgMjU1LjMwNmE1LjY0IDUuNjQgMCAwIDEtNS4wNzMtMy4xNTcgNS4zNiA1LjM2IDAgMCAxIC41MDctNS42MzdsNTkuOTgtODIuNTg0LTEwNS4wMiA0Mi44OTlhNS44IDUuOCAwIDAgMS0yLjI1NS40NzkgNS42NCA1LjY0IDAgMCAxLTUuMzg0LTQuMDU5IDUuNDEgNS40MSAwIDAgMSAyLjMxMS02LjE3Mmw5Mi4zNjUtNTQuNTQtMTYyLjYzMi05LjM1N2E1LjYzNyA1LjYzNyAwIDAgMSAwLTExLjEwNmwxNjIuNzE3LTkuMzMtOTIuMzkzLTU0LjUzOGE1LjQxIDUuNDEgMCAwIDEtMi4zMTEtNi4xNzMgNS42NCA1LjY0IDAgMCAxIDUuMzU1LTQuMDU5IDUuMiA1LjIgMCAwIDEgMi4yNTUuNTA3bDEwNS4wNDggNDIuOTU1LTU5Ljk4LTgyLjU1NWE1LjM2IDUuMzYgMCAwIDEtLjUwNy01LjYzOEE1LjY0IDUuNjQgMCAwIDEgMTI5Ljg5NCAwYzEuNDguMDEgMi44OTQuNjIgMy45MTcgMS42OTFMMjUzLjM0NyAxMjEuMmE5LjA3NiA5LjA3NiAwIDAgMSAwIDEyLjgyNEwxMzMuNzU1IDI1My42NzJhNS40NCA1LjQ0IDAgMCAxLTMuODkgMS42MzQiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyBmaWxsPSJjdXJyZW50Q29sb3IiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgcHJlc2VydmVBc3BlY3RSYXRpbz0ieE1pZFlNaWQiIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48dGl0bGU+TGF1bmNoRGFya2x5PC90aXRsZT48cGF0aCBkPSJNMTI5Ljg2NSAyNTUuMzA2YTUuNjQgNS42NCAwIDAgMS01LjA3My0zLjE1NyA1LjM2IDUuMzYgMCAwIDEgLjUwNy01LjYzN2w1OS45OC04Mi41ODQtMTA1LjAyIDQyLjg5OWE1LjggNS44IDAgMCAxLTIuMjU1LjQ3OSA1LjY0IDUuNjQgMCAwIDEtNS4zODQtNC4wNTkgNS40MSA1LjQxIDAgMCAxIDIuMzExLTYuMTcybDkyLjM2NS01NC41NC0xNjIuNjMyLTkuMzU3YTUuNjM3IDUuNjM3IDAgMCAxIDAtMTEuMTA2bDE2Mi43MTctOS4zMy05Mi4zOTMtNTQuNTM4YTUuNDEgNS40MSAwIDAgMS0yLjMxMS02LjE3MyA1LjY0IDUuNjQgMCAwIDEgNS4zNTUtNC4wNTkgNS4yIDUuMiAwIDAgMSAyLjI1NS41MDdsMTA1LjA0OCA0Mi45NTUtNTkuOTgtODIuNTU1YTUuMzYgNS4zNiAwIDAgMS0uNTA3LTUuNjM4QTUuNjQgNS42NCAwIDAgMSAxMjkuODk0IDBjMS40OC4wMSAyLjg5NC42MiAzLjkxNyAxLjY5MUwyNTMuMzQ3IDEyMS4yYTkuMDc2IDkuMDc2IDAgMCAxIDAgMTIuODI0TDEzMy43NTUgMjUzLjY3MmE1LjQ0IDUuNDQgMCAwIDEtMy44OSAxLjYzNCIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type LaunchdarklyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** LaunchDarkly. */
export function LaunchdarklyLogo({ size = 48, variant = "icon", color = "currentColor", alt = "LaunchDarkly", style, ...props }: LaunchdarklyLogoProps) {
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

export default LaunchdarklyLogo;
