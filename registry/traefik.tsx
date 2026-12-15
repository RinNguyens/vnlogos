// Traefik Proxy logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMyNGExYzEiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDEuMTljMS4wOSAwIDIuMDYuNzcgMi4wNiAxLjcxIDAgLjk1LS45MiAxLjcyLTIuMDYgMS43MnEtLjIgMC0uNS0uMDdhLjcuNyAwIDAgMC0uNDguMDhsLTcuMzcgNC4yYS4zNC4zNCAwIDAgMCAwIC42bDcuOTkgNC40OGEuNy43IDAgMCAwIC42NyAwbDguMDMtNC40NmEuMzQuMzQgMCAwIDAgMC0uNmwtMi41LTEuNDNhLjcuNyAwIDAgMC0uNjcgMGwtMi42NSAxLjQ3YS4yLjIgMCAwIDAtLjEyLjE4di4wMmMwIC45NS0uOTIgMS43Mi0yLjA2IDEuNzJzLTIuMDUtLjc3LTIuMDUtMS43MmMwLS45NC45Mi0xLjcxIDIuMDUtMS43MWguMTVsLjA4LjAxLjEuMDJhLjcuNyAwIDAgMCAuNDMtLjA4TDE3IDUuMTVjLjMtLjE2LjY3LS4xNy45Ny0uMDFsLjA0LjAyIDUuNDcgMy4xYTEuMDMgMS4wMyAwIDAgMSAuMDMgMS43OGwtLjA0LjAyLTMuNjUgMi4wM2EuMzQuMzQgMCAwIDAgMCAuNmwzLjYyIDEuOTFjLjcyLjM4Ljc0IDEuNC4wMyAxLjhsLTExIDYuMjhhMSAxIDAgMCAxLTEuMDEgMEwuNTMgMTYuNDNhMS4wMyAxLjAzIDAgMCAxIC4wMy0xLjhsMy42Ni0xLjkyYS4zNC4zNCAwIDAgMCAuMDEtLjZsLTMuNy0yLjA4YTEuMDMgMS4wMyAwIDAgMS0uMDUtMS43N2wuMDQtLjAyIDkuMS01LjE4YS43LjcgMCAwIDAgLjMtLjM3bC4wMi0uMDNBMiAyIDAgMCAxIDEyIDEuMTltNS4wOCAxMi42My00LjUgMi41OS0uMDQuMDJhMSAxIDAgMCAxLS45Ny0uMDJsLTQuNDgtMi41M2EuNy43IDAgMCAwLS42NSAwbC0yLjU4IDEuMzRhLjM0LjM0IDAgMCAwLS4wMS42bDcuODkgNC41MmEuNy43IDAgMCAwIC42NyAwbDcuOTYtNC41NWEuMzQuMzQgMCAwIDAtLjAxLS42bC0yLjYzLTEuMzhhLjcuNyAwIDAgMC0uNjUuMDEiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMS4xOWMxLjA5IDAgMi4wNi43NyAyLjA2IDEuNzEgMCAuOTUtLjkyIDEuNzItMi4wNiAxLjcycS0uMiAwLS41LS4wN2EuNy43IDAgMCAwLS40OC4wOGwtNy4zNyA0LjJhLjM0LjM0IDAgMCAwIDAgLjZsNy45OSA0LjQ4YS43LjcgMCAwIDAgLjY3IDBsOC4wMy00LjQ2YS4zNC4zNCAwIDAgMCAwLS42bC0yLjUtMS40M2EuNy43IDAgMCAwLS42NyAwbC0yLjY1IDEuNDdhLjIuMiAwIDAgMC0uMTIuMTh2LjAyYzAgLjk1LS45MiAxLjcyLTIuMDYgMS43MnMtMi4wNS0uNzctMi4wNS0xLjcyYzAtLjk0LjkyLTEuNzEgMi4wNS0xLjcxaC4xNWwuMDguMDEuMS4wMmEuNy43IDAgMCAwIC40My0uMDhMMTcgNS4xNWMuMy0uMTYuNjctLjE3Ljk3LS4wMWwuMDQuMDIgNS40NyAzLjFhMS4wMyAxLjAzIDAgMCAxIC4wMyAxLjc4bC0uMDQuMDItMy42NSAyLjAzYS4zNC4zNCAwIDAgMCAwIC42bDMuNjIgMS45MWMuNzIuMzguNzQgMS40LjAzIDEuOGwtMTEgNi4yOGExIDEgMCAwIDEtMS4wMSAwTC41MyAxNi40M2ExLjAzIDEuMDMgMCAwIDEgLjAzLTEuOGwzLjY2LTEuOTJhLjM0LjM0IDAgMCAwIC4wMS0uNmwtMy43LTIuMDhhMS4wMyAxLjAzIDAgMCAxLS4wNS0xLjc3bC4wNC0uMDIgOS4xLTUuMThhLjcuNyAwIDAgMCAuMy0uMzdsLjAyLS4wM0EyIDIgMCAwIDEgMTIgMS4xOW01LjA4IDEyLjYzLTQuNSAyLjU5LS4wNC4wMmExIDEgMCAwIDEtLjk3LS4wMmwtNC40OC0yLjUzYS43LjcgMCAwIDAtLjY1IDBsLTIuNTggMS4zNGEuMzQuMzQgMCAwIDAtLjAxLjZsNy44OSA0LjUyYS43LjcgMCAwIDAgLjY3IDBsNy45Ni00LjU1YS4zNC4zNCAwIDAgMC0uMDEtLjZsLTIuNjMtMS4zOGEuNy43IDAgMCAwLS42NS4wMSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type TraefikLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Traefik Proxy, brand colour #24A1C1. */
export function TraefikLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Traefik Proxy", style, ...props }: TraefikLogoProps) {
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

export default TraefikLogo;
