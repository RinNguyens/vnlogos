// Proton VPN logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM2NmRlYjEiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTEwLjE4IDIwLjA2Ljg1LTEuMjggNi41Mi05Ljg0Yy41Ny0uODYuMDItMi4wMS0xLTIuMTNMLjM3IDQuOTVsOC4zNyAxNS4wNmEuODQuODQgMCAwIDAgMS40Mi4wNXptMTMuNC0xMi45Mi05LjY2IDE0LjYxYTIuNTIgMi41MiAwIDAgMS00LjI5LS4xNmwtLjEtLjE3cS40Ni0uMDIuODYtLjIzYTIgMiAwIDAgMCAuNjEtLjU3bC44Ni0xLjI4IDYuNTItOS44NWMuNDYtLjcuNTMtMS41Ni4xNy0yLjMxYTIuNCAyLjQgMCAwIDAtMS45LTEuMzdMLjUgMy45Ni4wMiAzLjlhMi41IDIuNSAwIDAgMSAyLjc2LTIuNzZsMTkgMi4xNmEyLjUgMi41IDAgMCAxIDEuOCAzLjg0Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMTAuMTggMjAuMDYuODUtMS4yOCA2LjUyLTkuODRjLjU3LS44Ni4wMi0yLjAxLTEtMi4xM0wuMzcgNC45NWw4LjM3IDE1LjA2YS44NC44NCAwIDAgMCAxLjQyLjA1em0xMy40LTEyLjkyLTkuNjYgMTQuNjFhMi41MiAyLjUyIDAgMCAxLTQuMjktLjE2bC0uMS0uMTdxLjQ2LS4wMi44Ni0uMjNhMiAyIDAgMCAwIC42MS0uNTdsLjg2LTEuMjggNi41Mi05Ljg1Yy40Ni0uNy41My0xLjU2LjE3LTIuMzFhMi40IDIuNCAwIDAgMC0xLjktMS4zN0wuNSAzLjk2LjAyIDMuOWEyLjUgMi41IDAgMCAxIDIuNzYtMi43NmwxOSAyLjE2YTIuNSAyLjUgMCAwIDEgMS44IDMuODQiLz48L3N2Zz4K\") center / contain no-repeat";

export type ProtonvpnLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Proton VPN, brand colour #66DEB1. */
export function ProtonvpnLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Proton VPN", style, ...props }: ProtonvpnLogoProps) {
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

export default ProtonvpnLogo;
