// Bugsnag logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkJ1Z1NuYWc8L3RpdGxlPjxwYXRoIGZpbGw9IiM4NGE3ZmYiIGQ9Ik02LjcgNi43aDI0Mi42djI0Mi42SDYuN3oiLz48cGF0aCBmaWxsPSIjMTczNjQ3IiBkPSJNMjQyLjUgMTMuNXYyMjloLTIyOXYtMjI5ek0yNTYgMEgwdjI1NmgyNTZ6Ii8+PHBhdGggZmlsbD0iIzE3MzY0NyIgZD0ibTk1LjcgMzYgOS42IDUuN3Y3NmgyM2MyNy42LS4yIDM4LjYgMTcuOSAzOC44IDM2LjUuNCAyNS4yLTI2LjQgNDMuNy01My4yIDMxLjFBMzggMzggMCAwIDEgOTMgMTUzLjd2LTIzLjZINzguM3YyMC40YTUyLjMgNTIuMyAwIDAgMCA0OSA1MyA0OS41IDQ5LjUgMCAwIDAgNTUuNC01MC4zIDQ3IDQ3IDAgMCAwLTQ5LTQ5aC04VjkxLjRoNS4zYzM1LjYgMCA2MC43IDIzLjUgNjMuOCA1NS40YTYyLjMgNjIuMyAwIDAgMS02MS41IDY5LjRoLTEuMWMtNDEuOCAwLTY1LjUtMjkuNS02NS41LTYzLjR2LTM1aDI2LjdsLS4xLTYzLjMtMTQuMSA3djQzLjJINjd2LTUyem0zNC41IDk0aC0yNC43djIyLjdjMCAxNC4zIDEyIDI1LjMgMjYuMiAyNS40IDE0IDAgMjMuNS0xMS41IDIzLjUtMjN2LS41YTI0IDI0IDAgMCAwLTI1LTI0LjVtLjYgMTQuMmE5LjYgOS42IDAgMSAxIDAgMTkuMyA5LjYgOS42IDAgMCAxIDAtMTkuMyIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkJ1Z1NuYWc8L3RpdGxlPjxwYXRoIGZpbGw9IiM4NGE3ZmYiIGQ9Ik02LjcgNi43aDI0Mi42djI0Mi42SDYuN3oiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMjQyLjUgMTMuNXYyMjloLTIyOXYtMjI5ek0yNTYgMEgwdjI1NmgyNTZ6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0ibTk1LjcgMzYgOS42IDUuN3Y3NmgyM2MyNy42LS4yIDM4LjYgMTcuOSAzOC44IDM2LjUuNCAyNS4yLTI2LjQgNDMuNy01My4yIDMxLjFBMzggMzggMCAwIDEgOTMgMTUzLjd2LTIzLjZINzguM3YyMC40YTUyLjMgNTIuMyAwIDAgMCA0OSA1MyA0OS41IDQ5LjUgMCAwIDAgNTUuNC01MC4zIDQ3IDQ3IDAgMCAwLTQ5LTQ5aC04VjkxLjRoNS4zYzM1LjYgMCA2MC43IDIzLjUgNjMuOCA1NS40YTYyLjMgNjIuMyAwIDAgMS02MS41IDY5LjRoLTEuMWMtNDEuOCAwLTY1LjUtMjkuNS02NS41LTYzLjR2LTM1aDI2LjdsLS4xLTYzLjMtMTQuMSA3djQzLjJINjd2LTUyem0zNC41IDk0aC0yNC43djIyLjdjMCAxNC4zIDEyIDI1LjMgMjYuMiAyNS40IDE0IDAgMjMuNS0xMS41IDIzLjUtMjN2LS41YTI0IDI0IDAgMCAwLTI1LTI0LjVtLjYgMTQuMmE5LjYgOS42IDAgMSAxIDAgMTkuMyA5LjYgOS42IDAgMCAxIDAtMTkuMyIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48ZGVmcz48bWFzayBpZD0iYnVnc25hZy1tb25vLWN1dCIgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyNTYiIHg9IjAiIHk9IjAiIG1hc2tVbml0cz0idXNlclNwYWNlT25Vc2UiPjx0aXRsZT5CdWdTbmFnPC90aXRsZT48cGF0aCBmaWxsPSIjZmZmIiBkPSJNNi43IDYuN2gyNDIuNnYyNDIuNkg2Ljd6Ii8+PHBhdGggZD0iTTI0Mi41IDEzLjV2MjI5aC0yMjl2LTIyOXpNMjU2IDBIMHYyNTZoMjU2eiIvPjxwYXRoIGQ9Im05NS43IDM2IDkuNiA1Ljd2NzZoMjNjMjcuNi0uMiAzOC42IDE3LjkgMzguOCAzNi41LjQgMjUuMi0yNi40IDQzLjctNTMuMiAzMS4xQTM4IDM4IDAgMCAxIDkzIDE1My43di0yMy42SDc4LjN2MjAuNGE1Mi4zIDUyLjMgMCAwIDAgNDkgNTMgNDkuNSA0OS41IDAgMCAwIDU1LjQtNTAuMyA0NyA0NyAwIDAgMC00OS00OWgtOFY5MS40aDUuM2MzNS42IDAgNjAuNyAyMy41IDYzLjggNTUuNGE2Mi4zIDYyLjMgMCAwIDEtNjEuNSA2OS40aC0xLjFjLTQxLjggMC02NS41LTI5LjUtNjUuNS02My40di0zNWgyNi43bC0uMS02My4zLTE0LjEgN3Y0My4ySDY3di01MnptMzQuNSA5NGgtMjQuN3YyMi43YzAgMTQuMyAxMiAyNS4zIDI2LjIgMjUuNCAxNCAwIDIzLjUtMTEuNSAyMy41LTIzdi0uNWEyNCAyNCAwIDAgMC0yNS0yNC41bS42IDE0LjJhOS42IDkuNiAwIDEgMSAwIDE5LjMgOS42IDkuNiAwIDAgMSAwLTE5LjMiLz48L21hc2s+PC9kZWZzPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTAgMGgyNTZ2MjU2SDB6IiBtYXNrPSJ1cmwoI2J1Z3NuYWctbW9uby1jdXQpIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type BugsnagLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Bugsnag, brand colour #173647. */
export function BugsnagLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Bugsnag", style, ...props }: BugsnagLogoProps) {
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

export default BugsnagLogo;
