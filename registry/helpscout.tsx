// Help Scout logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMxMCI+PHBhdGggZmlsbD0iIzEyOTJlZSIgZD0ibTE4LjQzIDE4MC45NyA5MC40OS05MC40OWE2My43IDYzLjcgMCAwIDAgMTguOTktNDUuNDJBNjQuMyA2NC4zIDAgMCAwIDEwOS40OCAwTDE4Ljk5IDkwLjQ4QTYzLjcgNjMuNyAwIDAgMCAwIDEzNS45MWE2NCA2NCAwIDAgMCAxOC40MyA0NS4wNm0yMTkuMTQtNTIuODgtOTAuNDkgOTAuNDlBNjMuNyA2My43IDAgMCAwIDEyOC4xIDI2NGE2NC4zIDY0LjMgMCAwIDAgMTguNDMgNDUuMDVsOTAuNDktOTAuNDhBNjMuNyA2My43IDAgMCAwIDI1NiAxNzMuMTVhNjQgNjQgMCAwIDAtMTguNDMtNDUuMDZNMjM3IDkwLjY3YTYzLjcgNjMuNyAwIDAgMCAxOS00NS40M0E2NC4zIDY0LjMgMCAwIDAgMjM3LjU3LjJMMTguOTkgMjE4LjU4QTY0LjIgNjQuMiAwIDAgMCAwIDI2NC4xOWE2NC4zIDY0LjMgMCAwIDAgMTguNDMgNDUuMDZ6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMy41IDE0LjA0IDcuMDItNy4wMmE1IDUgMCAwIDAgMS40Ny0zLjUyQTUgNSAwIDAgMCAxMC41NiAwTDMuNTQgNy4wMmE1IDUgMCAwIDAtMS40NyAzLjUzYzAgMS4zNy41NSAyLjYgMS40MyAzLjVtMTctNC4xLTcuMDIgNy4wMmE1IDUgMCAwIDAtMS40NyAzLjUzIDUgNSAwIDAgMCAxLjQzIDMuNWw3LjAyLTcuMDNhNSA1IDAgMCAwIDEuNDctMy41MmMwLTEuMzgtLjU1LTIuNi0xLjQzLTMuNW0tLjA0LTIuOWE1IDUgMCAwIDAgMS40Ny0zLjUzQTUgNSAwIDAgMCAyMC41LjAxTDMuNTQgMTYuOThBNSA1IDAgMCAwIDMuNSAyNFoiLz48L3N2Zz4K\") center / contain no-repeat";

export type HelpscoutLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Help Scout, brand colour #1292EE. */
export function HelpscoutLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Help Scout", style, ...props }: HelpscoutLogoProps) {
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

export default HelpscoutLogo;
