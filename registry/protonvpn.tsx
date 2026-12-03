// Proton VPN logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM2NmRlYjEiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTEwLjE3NiAyMC4wNTguODU4LTEuMjggNi41MTMtOS44MzhjLjU3LS44Ni4wMjYtMi4wMTQtMS4wMDUtMi4xMzFMLjM3OCA0Ljk1bDguMzczIDE1LjA1NWEuODQuODQgMCAwIDAgMS40MjQuMDUyaC4wMDF6TTIzLjU4NiA3LjE0bC05LjY2MiAxNC42MWMtMS4wMzYgMS41NjctMy4zOCAxLjQ3OC00LjI5My0uMTYybC0uMDkzLS4xNjhjLjMtLjAxLjU5NC0uMDg2Ljg1NS0uMjM1YTEuODUgMS44NSAwIDAgMCAuNjEyLS41N2wuODYtMS4yOCA2LjUxNi05Ljg0NGMuNDYtLjY5NC41MjUtMS41Ni4xNzMtMi4zMTRhMi4zOCAyLjM4IDAgMCAwLTEuODk5LTEuMzY0TC40OTMgMy45NTZsLS40NzYtLjA1NEMtLjE2MyAyLjM5MiAxLjEwMS45NSAyLjc4NCAxLjE0M2wxOC45OTEgMi4xNmMxLjg1Ni4yMSAyLjgzNSAyLjI4OSAxLjgxMiAzLjgzOHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMTAuMTc2IDIwLjA1OC44NTgtMS4yOCA2LjUxMy05LjgzOGMuNTctLjg2LjAyNi0yLjAxNC0xLjAwNS0yLjEzMUwuMzc4IDQuOTVsOC4zNzMgMTUuMDU1YS44NC44NCAwIDAgMCAxLjQyNC4wNTJoLjAwMXpNMjMuNTg2IDcuMTRsLTkuNjYyIDE0LjYxYy0xLjAzNiAxLjU2Ny0zLjM4IDEuNDc4LTQuMjkzLS4xNjJsLS4wOTMtLjE2OGMuMy0uMDEuNTk0LS4wODYuODU1LS4yMzVhMS44NSAxLjg1IDAgMCAwIC42MTItLjU3bC44Ni0xLjI4IDYuNTE2LTkuODQ0Yy40Ni0uNjk0LjUyNS0xLjU2LjE3My0yLjMxNGEyLjM4IDIuMzggMCAwIDAtMS44OTktMS4zNjRMLjQ5MyAzLjk1NmwtLjQ3Ni0uMDU0Qy0uMTYzIDIuMzkyIDEuMTAxLjk1IDIuNzg0IDEuMTQzbDE4Ljk5MSAyLjE2YzEuODU2LjIxIDIuODM1IDIuMjg5IDEuODEyIDMuODM4eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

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
