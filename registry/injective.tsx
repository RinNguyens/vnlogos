// Injective logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0OCA0OCI+PGNpcmNsZSBjeD0iMjQiIGN5PSIyNCIgcj0iMjQiIGZpbGw9IiM0ZDNkZmYiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJtMjcuMzYgOC4zOC0uMS4yYTguMyA4LjMgMCAwIDEgNS4yMiA3LjY4YzAgMy41Mi0yLjMgNi43Mi02Ljc4IDkuNDRsLS43NC40NGMtMy4zNiAyLjA1LTUuMDYgNC4zNi01LjA2IDcuMTQgMCAzLjU4IDIuODIgNi4yIDYuNyA2LjIgNi4yIDAgMTMuNC02LjYyIDEzLjQtMTUuNDVxLS4wMi0yLjE3LS41NC00LjE5bC0uMjMuMDZjLjEuNzQuMTMgMS4yOC4xMyAxLjggMCA1LjIxLTIuOTQgOS43LTcuODcgMTIuNjdsLS40OC4yOWE2IDYgMCAwIDEtMi44NS45NmMtMS4xOCAwLTIuMDgtLjc3LTIuMDgtMS45IDAtLjk1LjY0LTEuOTEgMi43Mi0zLjEzbC42LS4zNWM0LjYyLTIuNjkgNy4xOC02LjQ2IDcuMTgtMTAuNjYgMC01LjMtMy45Ny05LjctOS4yMi0xMS4ybS02LjcyIDMxLjI3LjEtLjJhOC4zIDguMyAwIDAgMS01LjIyLTcuNjdjMC0zLjUyIDIuMy02LjcyIDYuNzgtOS40NGwuNzQtLjQ1YzMuMzYtMi4wNSA1LjA2LTQuMzUgNS4wNi03LjE0IDAtMy41OC0yLjgyLTYuMi02LjctNi4yQzE1LjIgOC41NCA4IDE1LjE2IDggMjRxLjAyIDIuMTcuNTQgNC4ybC4yMy0uMDdjLS4xLS43NC0uMTMtMS4yOC0uMTMtMS44IDAtNS4yMSAyLjk0LTkuNjkgNy44Ny0xMi42N2wuNDgtLjI4YTYgNiAwIDAgMSAyLjg1LS45NmMxLjE4IDAgMi4wOC43NiAyLjA4IDEuODggMCAuOTYtLjY0IDEuOTItMi43MiAzLjE0bC0uNi4zNWMtNC42MiAyLjY5LTcuMTggNi40Ny03LjE4IDEwLjY2IDAgNS4zMSAzLjk3IDkuNyA5LjIyIDExLjIiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0OCA0OCI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0yNCAwYTI0IDI0IDAgMSAwIDAgNDggMjQgMjQgMCAxIDAgMC00OG0zLjM2IDguMzgtLjEuMmE4LjMgOC4zIDAgMCAxIDUuMjIgNy42OGMwIDMuNTItMi4zIDYuNzItNi43OCA5LjQ0bC0uNzQuNDRjLTMuMzYgMi4wNS01LjA2IDQuMzYtNS4wNiA3LjE0IDAgMy41OCAyLjgyIDYuMiA2LjcgNi4yIDYuMiAwIDEzLjQtNi42MiAxMy40LTE1LjQ1cS0uMDItMi4xNy0uNTQtNC4xOWwtLjIzLjA2Yy4xLjc0LjEzIDEuMjguMTMgMS44IDAgNS4yMS0yLjk0IDkuNy03Ljg3IDEyLjY3bC0uNDguMjlhNiA2IDAgMCAxLTIuODUuOTZjLTEuMTggMC0yLjA4LS43Ny0yLjA4LTEuOSAwLS45NS42NC0xLjkxIDIuNzItMy4xM2wuNi0uMzVjNC42Mi0yLjY5IDcuMTgtNi40NiA3LjE4LTEwLjY2IDAtNS4zLTMuOTctOS43LTkuMjItMTEuMm0tNi43MiAzMS4yNy4xLS4yYTguMyA4LjMgMCAwIDEtNS4yMi03LjY3YzAtMy41MiAyLjMtNi43MiA2Ljc4LTkuNDRsLjc0LS40NWMzLjM2LTIuMDUgNS4wNi00LjM1IDUuMDYtNy4xNCAwLTMuNTgtMi44Mi02LjItNi43LTYuMkMxNS4yIDguNTQgOCAxNS4xNiA4IDI0cS4wMiAyLjE3LjU0IDQuMmwuMjMtLjA3Yy0uMS0uNzQtLjEzLTEuMjgtLjEzLTEuOCAwLTUuMjEgMi45NC05LjY5IDcuODctMTIuNjdsLjQ4LS4yOGE2IDYgMCAwIDEgMi44NS0uOTZjMS4xOCAwIDIuMDguNzYgMi4wOCAxLjg4IDAgLjk2LS42NCAxLjkyLTIuNzIgMy4xNGwtLjYuMzVjLTQuNjIgMi42OS03LjE4IDYuNDctNy4xOCAxMC42NiAwIDUuMzEgMy45NyA5LjcgOS4yMiAxMS4yIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type InjectiveLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Injective, brand colour #4D3DFF. */
export function InjectiveLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Injective", style, ...props }: InjectiveLogoProps) {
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

export default InjectiveLogo;
