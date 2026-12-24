// Upstash logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDM0MSI+PHRpdGxlPnVwc3Rhc2g8L3RpdGxlPjxwYXRoIGZpbGw9IiMwMGM5OGQiIGQ9Ik0wIDI5OC40QTE0NC44IDE0NC44IDAgMCAwIDIwNC44IDkzLjZsLTI1LjYgMjUuNkExMDguNiAxMDguNiAwIDAgMSAyNS42IDI3Mi44eiIvPjxwYXRoIGZpbGw9IiMwMGM5OGQiIGQ9Ik01MS4yIDI0Ny4yYTcyLjQgNzIuNCAwIDEgMCAxMDIuNC0xMDIuNEwxMjggMTcwLjRhMzYuMiAzNi4yIDAgMSAxLTUxLjIgNTEuMnpNMjU2IDQyLjRBMTQ0LjggMTQ0LjggMCAwIDAgNTEuMiAyNDcuMmwyNS42LTI1LjZBMTA4LjYgMTA4LjYgMCAwIDEgMjMwLjQgNjh6Ii8+PHBhdGggZmlsbD0iIzAwYzk4ZCIgZD0iTTIwNC44IDkzLjZBNzIuNCA3Mi40IDAgMSAwIDEwMi40IDE5NmwyNS42LTI1LjZhMzYuMiAzNi4yIDAgMSAxIDUxLjItNTEuMnoiLz48cGF0aCBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9Ii40IiBkPSJNMjU2IDQyLjRBMTQ0LjggMTQ0LjggMCAwIDAgNTEuMiAyNDcuMmwyNS42LTI1LjZBMTA4LjYgMTA4LjYgMCAwIDEgMjMwLjQgNjh6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZmlsbC1vcGFjaXR5PSIuNCIgZD0iTTIwNC44IDkzLjZBNzIuNCA3Mi40IDAgMSAwIDEwMi40IDE5NmwyNS42LTI1LjZhMzYuMiAzNi4yIDAgMSAxIDUxLjItNTEuMnoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4OC40MSIgaGVpZ2h0PSIxMTcuNzYiIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjE0LjggMC4yNCA4OC40MSAxMTcuNzYiPjxnIGNsaXAtcGF0aD0idXJsKCN1cHN0YXNoLWRhcmstdXBzdGFzaF9pY29uX2RhcmtfYmcpIj48cGF0aCBmaWxsPSIjMDBlOWEzIiBkPSJNMTUuMSAxMDMuMjRhNDkuNSA0OS41IDAgMCAwIDcwLjMyIDAgNTAuMiA1MC4yIDAgMCAwIDAtNzAuN2wtOC44IDguODNhMzcuNjUgMzcuNjUgMCAwIDEgMCA1My4wNCAzNy4xNCAzNy4xNCAwIDAgMS01Mi43MyAweiIvPjxwYXRoIGZpbGw9IiMwMGU5YTMiIGQ9Ik0zMi42OCA4NS41N2EyNC43NiAyNC43NiAwIDAgMCAzNS4xNiAwIDI1LjEgMjUuMSAwIDAgMCAwLTM1LjM2bC04Ljc5IDguODRhMTIuNTUgMTIuNTUgMCAwIDEgMCAxNy42OCAxMi40IDEyLjQgMCAwIDEtMTcuNTggMHoiLz48cGF0aCBmaWxsPSIjMDBlOWEzIiBkPSJNMTAzIDE0Ljg2YTQ5LjUgNDkuNSAwIDAgMC03MC4zMiAwIDUwLjIgNTAuMiAwIDAgMCAwIDcwLjdsOC44LTguODNhMzcuNjUgMzcuNjUgMCAwIDEgMC01My4wNCAzNy4xNCAzNy4xNCAwIDAgMSA1Mi43MiAweiIvPjxwYXRoIGZpbGw9IiMwMGU5YTMiIGQ9Ik04NS40MiAzMi41M2EyNC43NiAyNC43NiAwIDAgMC0zNS4xNiAwIDI1LjEgMjUuMSAwIDAgMCAwIDM1LjM2bDguNzktOC44NGExMi41NSAxMi41NSAwIDAgMSAwLTE3LjY4IDEyLjQgMTIuNCAwIDAgMSAxNy41OCAweiIvPjxwYXRoIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjgiIGQ9Ik0xMDMgMTQuODZhNDkuNSA0OS41IDAgMCAwLTcwLjMyIDAgNTAuMiA1MC4yIDAgMCAwIDAgNzAuN2w4LjgtOC44M2EzNy42NSAzNy42NSAwIDAgMSAwLTUzLjA0IDM3LjE0IDM3LjE0IDAgMCAxIDUyLjcyIDB6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZmlsbC1vcGFjaXR5PSIuOCIgZD0iTTg1LjQyIDMyLjUzYTI0Ljc2IDI0Ljc2IDAgMCAwLTM1LjE2IDAgMjUuMSAyNS4xIDAgMCAwIDAgMzUuMzZsOC43OS04Ljg0YTEyLjU1IDEyLjU1IDAgMCAxIDAtMTcuNjggMTIuNCAxMi40IDAgMCAxIDE3LjU4IDB6Ii8+PC9nPjxkZWZzPjxjbGlwUGF0aCBpZD0idXBzdGFzaC1kYXJrLXVwc3Rhc2hfaWNvbl9kYXJrX2JnIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTUgMGg4OHYxMThIMTV6Ii8+PC9jbGlwUGF0aD48L2RlZnM+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTMuODAzIDBjLTIuNjEgMC01LjIyLjk5NS03LjIxMSAyLjk4Ni0zLjk4MiAzLjk4My0zLjk4MiAxMC40NCAwIDE0LjQyMmE1LjEgNS4xIDAgMCAwIDcuMjEtNy4yMUwxMiAxMmEyLjU1IDIuNTUgMCAwIDEtMy42MDUgMy42MDVBNy42NDkgNy42NDkgMCAwIDEgMTkuMjEgNC43OWwxLjgwMy0xLjgwM0ExMC4xNyAxMC4xNyAwIDAgMCAxMy44MDMgME0xMiAxMmEyLjU1IDIuNTUgMCAwIDEgMy42MDUtMy42MDVBNy42NDkgNy42NDkgMCAwIDEgNC43OSAxOS4yMWwtMS44MDMgMS44MDNjMy45ODMgMy45ODIgMTAuNDQgMy45ODIgMTQuNDIyIDBzMy45ODItMTAuNDQgMC0xNC40MjJBNS4wOCA1LjA4IDAgMCAwIDEzLjgwMyA1LjFhNS4xIDUuMSAwIDAgMC0zLjYwNSA4LjcwM3oiLz48L3N2Zz4K\") center / contain no-repeat";

export type UpstashLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Upstash, brand colour #00E9A3. */
export function UpstashLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Upstash", style, ...props }: UpstashLogoProps) {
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

export default UpstashLogo;
