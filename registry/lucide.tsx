// Lucide logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmNTY1NjUiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE4LjQ4MyAxLjEyM2ExLjEgMS4xIDAgMCAwLS43NTIuMzYyIDEuMDkgMS4wOSAwIDAgMCAuMDg4IDEuNTQgMTEuOTYgMTEuOTYgMCAwIDEgNCA4Ljk0NiA3LjYyIDcuNjIgMCAwIDEtNy42MzcgNy42MzYgNy42MiA3LjYyIDAgMCAxLTcuNjM3LTcuNjM2IDMuMjU1IDMuMjU1IDAgMCAxIDMuMjczLTMuMjczYzEuODIgMCAzLjI3MyAxLjQ1IDMuMjczIDMuMjczYTEuMDkgMS4wOSAwIDAgMCAxLjA5IDEuMDkgMS4wOSAxLjA5IDAgMCAwIDEuMDkyLTEuMDljMC0zLTIuNDU1LTUuNDU1LTUuNDU1LTUuNDU1cy01LjQ1NCAyLjQ1NS01LjQ1NCA1LjQ1NWMwIDUuNDA4IDQuNDA4IDkuODE4IDkuODE4IDkuODE4UzI0IDE3LjM3OSAyNCAxMS45NzFBMTQuMTYgMTQuMTYgMCAwIDAgMTkuMjcyIDEuNGExLjEgMS4xIDAgMCAwLS43ODktLjI3N005LjgxOCAyLjE1QzQuNDA4IDIuMTUxIDAgNi41NjEgMCAxMS45N2ExNC4xNiAxNC4xNiAwIDAgMCA0LjggMTAuNjM3IDEuMDkgMS4wOSAwIDAgMCAxLjU0LS4wOTYgMS4wOSAxLjA5IDAgMCAwLS4wOTUtMS41NCAxMS45NiAxMS45NiAwIDAgMS00LjA2My05IDcuNjIgNy42MiAwIDAgMSA3LjYzNi03LjYzNyA3LjYyIDcuNjIgMCAwIDEgNy42MzcgNy42MzYgMy4yNTYgMy4yNTYgMCAwIDEtMy4yNzMgMy4yNzMgMy4yNTYgMy4yNTYgMCAwIDEtMy4yNzMtMy4yNzMgMS4wOSAxLjA5IDAgMCAwLTEuMDktMS4wOSAxLjA5IDEuMDkgMCAwIDAtMS4wOTIgMS4wOWMwIDMgMi40NTUgNS40NTUgNS40NTUgNS40NTVzNS40NTQtMi40NTUgNS40NTQtNS40NTVjMC01LjQwOC00LjQwOC05LjgxOC05LjgxOC05LjgxOHoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMi4wOCIgaGVpZ2h0PSIyMi4wOCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIHN0cm9rZS13aWR0aD0iMiIgdmlld0JveD0iMC45NiAwLjk4IDIyLjA4IDIyLjA4Ij48cGF0aCBzdHJva2U9IiNmZmYiIGQ9Ik0xNCAxMmE0IDQgMCAwIDAtOCAwIDggOCAwIDEgMCAxNiAwYzAtMy41NS0xLjU1LTYuNzUtNC04Ljk0Ii8+PHBhdGggc3Ryb2tlPSIjZjU2NTY1IiBkPSJNMTAgMTJhNCA0IDAgMCAwIDggMCA4IDggMCAxIDAtMTYgMGMwIDMuNTggMS41NyA2LjggNC4wNiA5Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTguNDgzIDEuMTIzYTEuMSAxLjEgMCAwIDAtLjc1Mi4zNjIgMS4wOSAxLjA5IDAgMCAwIC4wODggMS41NCAxMS45NiAxMS45NiAwIDAgMSA0IDguOTQ2IDcuNjIgNy42MiAwIDAgMS03LjYzNyA3LjYzNiA3LjYyIDcuNjIgMCAwIDEtNy42MzctNy42MzYgMy4yNTUgMy4yNTUgMCAwIDEgMy4yNzMtMy4yNzNjMS44MiAwIDMuMjczIDEuNDUgMy4yNzMgMy4yNzNhMS4wOSAxLjA5IDAgMCAwIDEuMDkgMS4wOSAxLjA5IDEuMDkgMCAwIDAgMS4wOTItMS4wOWMwLTMtMi40NTUtNS40NTUtNS40NTUtNS40NTVzLTUuNDU0IDIuNDU1LTUuNDU0IDUuNDU1YzAgNS40MDggNC40MDggOS44MTggOS44MTggOS44MThTMjQgMTcuMzc5IDI0IDExLjk3MUExNC4xNiAxNC4xNiAwIDAgMCAxOS4yNzIgMS40YTEuMSAxLjEgMCAwIDAtLjc4OS0uMjc3TTkuODE4IDIuMTVDNC40MDggMi4xNTEgMCA2LjU2MSAwIDExLjk3YTE0LjE2IDE0LjE2IDAgMCAwIDQuOCAxMC42MzcgMS4wOSAxLjA5IDAgMCAwIDEuNTQtLjA5NiAxLjA5IDEuMDkgMCAwIDAtLjA5NS0xLjU0IDExLjk2IDExLjk2IDAgMCAxLTQuMDYzLTkgNy42MiA3LjYyIDAgMCAxIDcuNjM2LTcuNjM3IDcuNjIgNy42MiAwIDAgMSA3LjYzNyA3LjYzNiAzLjI1NiAzLjI1NiAwIDAgMS0zLjI3MyAzLjI3MyAzLjI1NiAzLjI1NiAwIDAgMS0zLjI3My0zLjI3MyAxLjA5IDEuMDkgMCAwIDAtMS4wOS0xLjA5IDEuMDkgMS4wOSAwIDAgMC0xLjA5MiAxLjA5YzAgMyAyLjQ1NSA1LjQ1NSA1LjQ1NSA1LjQ1NXM1LjQ1NC0yLjQ1NSA1LjQ1NC01LjQ1NWMwLTUuNDA4LTQuNDA4LTkuODE4LTkuODE4LTkuODE4eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type LucideLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Lucide, brand colour #F56565. */
export function LucideLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Lucide", style, ...props }: LucideLogoProps) {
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

export default LucideLogo;
