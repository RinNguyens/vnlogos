// Marko logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDc4IDI1NiAxNDEiPjx0aXRsZT5NYXJrbzwvdGl0bGU+PHBhdGggZmlsbD0iIzAwY2ZmYiIgZD0iTTUzLjU3IDEyNC40OGE0LjggNC44IDAgMCAwIDAtNC44N0wzNi43NSA5MC43NmEyLjU4IDIuNTggMCAwIDAtNC40Ny0uMThsLS4xLjE4TC42NiAxNDYuMDJhNC45IDQuOSAwIDAgMCAwIDQuODdsMzguMjEgNjUuNTJhNC45IDQuOSAwIDAgMCA0LjI4IDIuNDNoMzIuNDdhMy4yNCAzLjI0IDAgMCAwIDIuOC00Ljk0bC0zOC4zNi02NS41MiIvPjxwYXRoIGZpbGw9IiM3Y2VkNjQiIGQ9Ik04NC4xMSAxNDguNDZoMzUuNDFjMS43OCAwIDMuNC0uOTYgNC4yOC0yLjUxbDExLjg4LTIxLjQ3YTUgNSAwIDAgMCAwLTQuODdsLTE2LjgyLTI4Ljc3YTIuNTggMi41OCAwIDAgMC00LjQ3LS4xOWwtLjEuMTktMTIuNTUgMjIuMzUtMTkuMTgtMzIuNzZhNC45IDQuOSAwIDAgMC00LjItMi40M2gtMzIuNGEzLjI1IDMuMjUgMCAwIDAtMi44NiA0Ljg0bC4wNy4xIDM2Ljc0IDYzLjA4YTUgNSAwIDAgMCA0LjI4IDIuNDQiLz48cGF0aCBmaWxsPSIjZmZkMTAwIiBkPSJtMTYzLjI4IDE0OC4zOS0zOC4yMiA2NS41MWEzLjIzIDMuMjMgMCAwIDAgMi44IDQuODdoMzIuNjFjMS43IDAgMy4zMi0uODkgNC4yLTIuNDRsMzguMzctNjUuNDRhNC45IDQuOSAwIDAgMCAwLTQuOTRsLTM4LjM2LTY1LjUxYTQuOSA0LjkgMCAwIDAtNC4yLTIuNDRoLTMyLjYyYTMuMjUgMy4yNSAwIDAgMC0yLjg2IDQuODRsLjA2LjF6Ii8+PHBhdGggZmlsbD0iI2ZmNTQ2NyIgZD0iTTE4MC40IDc4aDMyLjUzYTQuOSA0LjkgMCAwIDEgNC4yIDIuNDRsMzguMjIgNjUuNTFhNC45IDQuOSAwIDAgMSAwIDQuOTRsLTM4LjIyIDY1LjQ1YTQuOSA0LjkgMCAwIDEtNC4yIDIuNDNoLTMyLjU0YTMuMjUgMy4yNSAwIDAgMS0yLjktNC44MWwuMDItLjA2IDM4LjIyLTY1LjUyLTM4LjIxLTY1LjQ0YTMuMyAzLjMgMCAwIDEgMi44Ny00Ljk0Ii8+PHBhdGggZmlsbD0iIzAwNzNkOCIgZD0iTTAgMTQ4LjM5aDgybDE5Ljc1LTM1LjJWNzhoMTQuMDlsMzcuNjIgNzAuMzloMTAyLjU2VjMzNEgwIiBjbGlwLXBhdGg9InVybCgjbWFya28tYSkiLz48cGF0aCBmaWxsPSIjMDBiMDY4IiBkPSJNMCAxNDguMzloODJsMTkuNzUtMzUuMlY3OGgxNC4wOWwzNy42MiA3MC4zOWgxMDIuNTZWMzM0SDAiIGNsaXAtcGF0aD0idXJsKCNtYXJrby1iKSIvPjxwYXRoIGZpbGw9IiNmYzVjMDAiIGQ9Ik0wIDE0OC4zOWg4MmwxOS43NS0zNS4yVjc4aDE0LjA5bDM3LjYyIDcwLjM5aDEwMi41NlYzMzRIMCIgY2xpcC1wYXRoPSJ1cmwoI21hcmtvLWMpIi8+PHBhdGggZmlsbD0iI2NjMDA2NyIgZD0iTTAgMTQ4LjM5aDgybDE5Ljc1LTM1LjJWNzhoMTQuMDlsMzcuNjIgNzAuMzloMTAyLjU2VjMzNEgwIiBjbGlwLXBhdGg9InVybCgjbWFya28tZCkiLz48ZGVmcz48Y2xpcFBhdGggaWQ9Im1hcmtvLWEiPjxwYXRoIGZpbGw9IiMwMGNmZmIiIGQ9Ik01My41NyAxMjQuNDhhNC44IDQuOCAwIDAgMCAwLTQuODdMMzYuNzUgOTAuNzZhMi41OCAyLjU4IDAgMCAwLTQuNDctLjE4bC0uMS4xOEwuNjYgMTQ2LjAyYTQuOSA0LjkgMCAwIDAgMCA0Ljg3bDM4LjIxIDY1LjUyYTQuOSA0LjkgMCAwIDAgNC4yOCAyLjQzaDMyLjQ3YTMuMjQgMy4yNCAwIDAgMCAyLjgtNC45NGwtMzguMzYtNjUuNTIiLz48L2NsaXBQYXRoPjxjbGlwUGF0aCBpZD0ibWFya28tYiI+PHBhdGggZmlsbD0iIzdjZWQ2NCIgZD0iTTg0LjExIDE0OC40NmgzNS40MWMxLjc4IDAgMy40LS45NiA0LjI4LTIuNTFsMTEuODgtMjEuNDdhNSA1IDAgMCAwIDAtNC44N2wtMTYuODItMjguNzdhMi41OCAyLjU4IDAgMCAwLTQuNDctLjE4bC0uMS4xOC0xMi41NSAyMi4zNS0xOS4xOC0zMi43NWE0LjkgNC45IDAgMCAwLTQuMi0yLjQ0aC0zMi40YTMuMjUgMy4yNSAwIDAgMC0yLjg2IDQuODRsLjA3LjEgMzYuNzQgNjMuMDhhNSA1IDAgMCAwIDQuMjggMi40NCIvPjwvY2xpcFBhdGg+PGNsaXBQYXRoIGlkPSJtYXJrby1jIj48cGF0aCBmaWxsPSIjZmZkMTAwIiBkPSJtMTYzLjI4IDE0OC4zOS0zOC4yMiA2NS41MWEzLjIzIDMuMjMgMCAwIDAgMi44IDQuODdoMzIuNjFjMS43IDAgMy4zMi0uODkgNC4yLTIuNDNsMzguMzctNjUuNDVhNC45IDQuOSAwIDAgMCAwLTQuOTRsLTM4LjM2LTY1LjUxYTQuOSA0LjkgMCAwIDAtNC4yLTIuNDRoLTMyLjYyYTMuMjUgMy4yNSAwIDAgMC0yLjg2IDQuODRsLjA2LjF6Ii8+PC9jbGlwUGF0aD48Y2xpcFBhdGggaWQ9Im1hcmtvLWQiPjxwYXRoIGZpbGw9IiNmZjU0NjciIGQ9Ik0xODAuNCA3OGgzMi41M2E0LjkgNC45IDAgMCAxIDQuMiAyLjQ0bDM4LjIyIDY1LjUxYTQuOSA0LjkgMCAwIDEgMCA0Ljk0bC0zOC4yMiA2NS40NWE0LjkgNC45IDAgMCAxLTQuMiAyLjQzaC0zMi41NGEzLjI1IDMuMjUgMCAwIDEtMi45LTQuODFsLjAyLS4wNiAzOC4yMi02NS41Mi0zOC4yMS02NS40NGEzLjMgMy4zIDAgMCAxIDIuODctNC45NCIvPjwvY2xpcFBhdGg+PC9kZWZzPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTUuNCA1LjQ2aC0zLjM5bC0yLjMgMy43N0w3LjQgNS40Nkg0bC00IDYuNTUgNCA2LjUzaDMuMzlsLTQtNi41NEw1LjcgOC4yMyA4LjAxIDEyaDMuMzlsMi4zMS0zLjc4TDE2LjAzIDEybC00LjAxIDYuNTRoMy4zOWw0LTYuNTR6bTQuNiAwaC0zLjM5bDQgNi41NC00LjAxIDYuNTRoMy4zOUwyNCAxMnoiLz48L3N2Zz4K\") center / contain no-repeat";

export type MarkoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Marko, brand colour #2596BE. */
export function MarkoLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Marko", style, ...props }: MarkoLogoProps) {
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

export default MarkoLogo;
