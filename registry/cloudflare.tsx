// Cloudflare logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDExNyI+PHRpdGxlPkNsb3VkZmxhcmU8L3RpdGxlPjxwYXRoIGZpbGw9IiNmYmFkNDEiIGQ9Ik0yMDUuNTIgNTAuODFxLTEuMjggMC0yLjU1LjA2LS4yLjAxLS40LjFhMS40IDEuNCAwIDAgMC0uOTIuOTlsLTMuNjMgMTIuNjdjLTEuNTYgNS40NS0uOTggMTAuNDggMS42NSAxNC4xOCAyLjQgMy40MSA2LjQyIDUuNDIgMTEuMjkgNS42NWwxOS42OCAxLjJjLjU4LjAyIDEuMDkuMyAxLjQuNzdhMiAyIDAgMCAxIC4yIDEuNyAyLjUgMi41IDAgMCAxLTIuMTQgMS42NWwtMjAuNDQgMS4yYy0xMS4xMS41MS0yMy4wNyA5LjU4LTI3LjI2IDIwLjYzbC0xLjQ3IDMuOWExLjEgMS4xIDAgMCAwIC45NiAxLjQ5aDcwLjQzYTEuOSAxLjkgMCAwIDAgMS44LTEuMzYgNTEgNTEgMCAwIDAgMS44OC0xMy44MWMwLTI4LjE2LTIyLjU4LTUwLjk5LTUwLjQ1LTUwLjk5Ii8+PHBhdGggZmlsbD0iI2Y2ODIxZiIgZD0ibTE3NC43OCAxMTUuMzYgMS4zLTQuNThjMS41Ny01LjQ1IDEtMTAuNDgtMS42My0xNC4xNy0yLjQyLTMuNDItNi40My01LjQzLTExLjMtNS42NmwtOTIuMzEtMS4yYTEuOCAxLjggMCAwIDEtMS40Ni0uNzcgMiAyIDAgMCAxLS4yLTEuNyAyLjUgMi41IDAgMCAxIDIuMTUtMS42NWw5My4xNy0xLjJjMTEuMDctLjUgMjMuMDItOS41OCAyNy4yMS0yMC42M2w1LjMxLTE0LjA0cS4zMy0uOTEuMTYtMS44NkMxOTEuMTMgMjAuNTEgMTY2LjkxIDAgMTM3Ljk2IDBjLTI2LjcgMC00OS4zMyAxNy40LTU3LjQ2IDQxLjZhMjcgMjcgMCAwIDAtMTkuMTYtNS4zNmMtMTIuOCAxLjI4LTIzLjA5IDExLjctMjQuMzYgMjQuNjRhMjggMjggMCAwIDAgLjcgOS42NEMxNi43OCA3MS4xNSAwIDg4LjQ1IDAgMTA5LjcycTAgMi45LjQxIDUuNjdjLjEyLjkuODggMS41NyAxLjc5IDEuNTdoMTcwLjQ4YTIuMiAyLjIgMCAwIDAgMi4xLTEuNjMiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTYuNSAxNi44NWMuMTYtLjUxLjEtLjk4LS4xNS0xLjMyUTE2IDE1LjA1IDE1LjMgMTVsLTguNjYtLjExYS4yLjIgMCAwIDEtLjEzLS4wNy4yLjIgMCAwIDEtLjAyLS4xNi4yLjIgMCAwIDEgLjItLjE2bDguNzQtLjFhMy4xIDMuMSAwIDAgMCAyLjU1LTEuOTJsLjUtMS4zYS4zLjMgMCAwIDAgLjAyLS4xNyA1LjY5IDUuNjkgMCAwIDAtMTAuOTQtLjU5IDIuNiAyLjYgMCAwIDAtMS44LS41IDIuNTYgMi41NiAwIDAgMC0yLjIyIDMuMTlBMy42MyAzLjYzIDAgMCAwIDAgMTYuNzVxMCAuMjcuMDQuNTNhLjIuMiAwIDAgMCAuMTcuMTVoMTUuOThhLjIuMiAwIDAgMCAuMi0uMTZ6bTIuNzctNS41Ny0uMjQuMDFxLS4wOSAwLS4xMy4xbC0uMzQgMS4xN3EtLjIxLjc4LjE2IDEuMzIuMzUuNDggMS4wNi41MmwxLjg0LjExcS4wOCAwIC4xNC4wN2EuMi4yIDAgMCAxIC4wMi4xNi4yLjIgMCAwIDEtLjIuMTZsLTEuOTMuMWEzLjEgMy4xIDAgMCAwLTIuNTUgMS45MmwtLjE0LjM2cS0uMDMuMTIuMS4xNGg2LjZhLjIuMiAwIDAgMCAuMTctLjEyIDUgNSAwIDAgMCAuMTctMS4yOCA0Ljc0IDQuNzQgMCAwIDAtNC43My00LjczIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type CloudflareLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Cloudflare, brand colour #F38020. */
export function CloudflareLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Cloudflare", style, ...props }: CloudflareLogoProps) {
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

export default CloudflareLogo;
