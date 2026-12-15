// Mintlify logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxOGUyOTkiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE1LjE1OC4wMDJhOC44IDguOCAwIDAgMC02LjI0OSAyLjU5bC0uMDYyLjA2M2gtLjAwM0wyLjY1NSA4Ljg0NGwtLjA2Mi4wNThhOC44NCA4Ljg0IDAgMCAwLS44MyAxMS41NWw2LjI1MS02LjI0OS4wNjUtLjA2M2E4Ljc4IDguNzggMCAwIDEtMS43NTgtNS4zODUgOC44IDguOCAwIDAgMSAuMjgzLTIuMTUxIDkgOSAwIDAgMSAyLjE1MS0uMjg2IDguOCA4LjggMCAwIDEgNS4zODYgMS43NiA4LjggOC44IDAgMCAxIDMuMDMyIDQuMTEgOC45IDguOSAwIDAgMSAuMjI1IDUuMjEgOSA5IDAgMCAwLS4zNDEuMDgyIDguODUgOC44NSAwIDAgMS00Ljg2OC0uMzAzIDguNyA4LjcgMCAwIDEtMi4zMjMtMS4yNWwtLjA2NC4wNjVMMy41NSAyMi4yNGE4Ljg1IDguODUgMCAwIDAgMTEuNTQ4LS44M2wuMDYtLjA2MiA2LjE5LTYuMTg3YTkgOSAwIDAgMS0uMzY3LjMzN3EuMTg4LS4xNjUuMzY2LS4zNDFsLjA2My0uMDU4QTguODIgOC44MiAwIDAgMCAyNCA4Ljg0NFYuMDAyWm0zLjI4OSAxNy4wNSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTUuMTYgMEE4LjggOC44IDAgMCAwIDguOSAyLjZsLS4wNi4wNS02LjIgNi4yLS4wNi4wNWE4Ljg0IDguODQgMCAwIDAtLjgzIDExLjU1TDggMTQuMmwuMDctLjA2YTguOCA4LjggMCAwIDEtMS43Ni01LjM5QTkgOSAwIDAgMSA2LjYgNi42YTkgOSAwIDAgMSAyLjE1LS4yOCA4LjggOC44IDAgMCAxIDUuNCAxLjc2IDkgOSAwIDAgMSAzLjAyIDQuMSA5IDkgMCAwIDEgLjIzIDUuMjJsLS4zNC4wOGE5IDkgMCAwIDEtNC44Ny0uMyA5IDkgMCAwIDEtMi4zMi0xLjI1bC0uMDcuMDYtNi4yNSA2LjI1YTguODUgOC44NSAwIDAgMCAxMS41NS0uODNsLjA2LS4wNiA2LjE5LTYuMTktLjM3LjM0LjM3LS4zNC4wNi0uMDZBOC44IDguOCAwIDAgMCAyNCA4Ljg0VjBabTMuMjkgMTcuMDUiLz48L3N2Zz4K\") center / contain no-repeat";

export type MintlifyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Mintlify, brand colour #18E299. */
export function MintlifyLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Mintlify", style, ...props }: MintlifyLogoProps) {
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

export default MintlifyLogo;
