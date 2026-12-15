// OneSignal logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIzNiI+PHBhdGggZmlsbD0iI2U0NGE0OSIgZD0iTTEyOC4zNCAwQzU3LjU4IDAgMCA1Ny41OCAwIDEyOC4zNGMwIDQ1LjEgMjMuNTkgODQuNjQgNTguMjggMTA3LjU0bDYuMjQtNC4xN2MxLjM5LS43IDMuNDctMi4wOCA0Ljg2LTIuNzcgMi4wOC0uNyA0LjE2LTIuMDggNS41NS0yLjc4IDIuMDgtLjcgNC4xNi0xLjM5IDYuMjQtMi43NyAxLjM5LS43IDMuNDctMS4zOSA0Ljg1LTIuMDggMi4wOS0uNyA0Ljg2LTEuNCA2Ljk0LTIuMDlzMy40Ny0uNjkgNS41NS0xLjM4YzIuMDgtLjcgMy40Ny0uNyA1LjU1LTEuMzkgMi4wOC0uNyA0LjE2LS43IDYuMjUtLjdzNC44NS0uNjkgNi45My0uNjl2LTc2LjMxaC02Ljkzdi0xMy44N2gzNC42OHY5MS41N2MxOS40MyAyLjc4IDM2Ljc3IDkuNzEgNTIuNzMgMTkuNDNhMTI3LjQgMTI3LjQgMCAwIDAgNTguMjctMTA3LjU0QzI1Ni43IDU3LjU4IDE5OS4xMSAwIDEyOC4zNCAwbTM4LjE2IDEyOC4zNGMwLTIwLjgtMTcuMzQtMzguMTUtMzguMTYtMzguMTUtMjAuOCAwLTM4LjE1IDE3LjM0LTM4LjE1IDM4LjE1YTM4LjEgMzguMSAwIDAgMCAyMC44MSAzNHY3LjYzYy0xNS45Ni02Ljk0LTI3Ljc1LTIyLjktMjcuNzUtNDEuNjMgMC0yNC45NyAyMC4xMi00NS4wOSA0NS4xLTQ1LjA5czQ1LjA5IDIwLjEyIDQ1LjA5IDQ1LjFjMCAxNS45NS04LjMzIDI5LjgzLTIwLjgyIDM4LjE1di04LjMyYzguMzMtNy42NCAxMy44OC0xOC4wNCAxMy44OC0yOS44NG0tMTMuODcgNzUuNjJ2LTcuNjNjMjguNDQtOS43MSA0OC41Ni0zNi43NyA0OC41Ni02OC42OCAwLTM5LjU0LTMyLjYtNzIuMTUtNzIuODUtNzIuMTVhNzIuODMgNzIuODMgMCAwIDAtNzIuODQgNzIuODRjMCAzNCAyMy41OSA2My4xMyA1NS41IDcwLjc3djYuOTNjLTM1LjM4LTcuNjMtNjIuNDQtMzkuNTQtNjIuNDQtNzcuNyAwLTQ0LjQgMzUuMzgtNzkuNzggNzkuNzgtNzkuNzhzNzkuNzkgMzUuMzggNzkuNzkgNzkuNzhjMCAzNS4zOC0yMy42IDY1LjkxLTU1LjUgNzUuNjIiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIzNiI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTI4LjM0IDBDNTcuNTggMCAwIDU3LjU4IDAgMTI4LjM0YzAgNDUuMSAyMy41OSA4NC42NCA1OC4yOCAxMDcuNTRsNi4yNC00LjE3YzEuMzktLjcgMy40Ny0yLjA4IDQuODYtMi43NyAyLjA4LS43IDQuMTYtMi4wOCA1LjU1LTIuNzggMi4wOC0uNyA0LjE2LTEuMzkgNi4yNC0yLjc3IDEuMzktLjcgMy40Ny0xLjM5IDQuODUtMi4wOCAyLjA5LS43IDQuODYtMS40IDYuOTQtMi4wOXMzLjQ3LS42OSA1LjU1LTEuMzhjMi4wOC0uNyAzLjQ3LS43IDUuNTUtMS4zOSAyLjA4LS43IDQuMTYtLjcgNi4yNS0uN3M0Ljg1LS42OSA2LjkzLS42OXYtNzYuMzFoLTYuOTN2LTEzLjg3aDM0LjY4djkxLjU3YzE5LjQzIDIuNzggMzYuNzcgOS43MSA1Mi43MyAxOS40M2ExMjcuNCAxMjcuNCAwIDAgMCA1OC4yNy0xMDcuNTRDMjU2LjcgNTcuNTggMTk5LjExIDAgMTI4LjM0IDBtMzguMTYgMTI4LjM0YzAtMjAuOC0xNy4zNC0zOC4xNS0zOC4xNi0zOC4xNS0yMC44IDAtMzguMTUgMTcuMzQtMzguMTUgMzguMTVhMzguMSAzOC4xIDAgMCAwIDIwLjgxIDM0djcuNjNjLTE1Ljk2LTYuOTQtMjcuNzUtMjIuOS0yNy43NS00MS42MyAwLTI0Ljk3IDIwLjEyLTQ1LjA5IDQ1LjEtNDUuMDlzNDUuMDkgMjAuMTIgNDUuMDkgNDUuMWMwIDE1Ljk1LTguMzMgMjkuODMtMjAuODIgMzguMTV2LTguMzJjOC4zMy03LjY0IDEzLjg4LTE4LjA0IDEzLjg4LTI5Ljg0bS0xMy44NyA3NS42MnYtNy42M2MyOC40NC05LjcxIDQ4LjU2LTM2Ljc3IDQ4LjU2LTY4LjY4IDAtMzkuNTQtMzIuNi03Mi4xNS03Mi44NS03Mi4xNWE3Mi44MyA3Mi44MyAwIDAgMC03Mi44NCA3Mi44NGMwIDM0IDIzLjU5IDYzLjEzIDU1LjUgNzAuNzd2Ni45M2MtMzUuMzgtNy42My02Mi40NC0zOS41NC02Mi40NC03Ny43IDAtNDQuNCAzNS4zOC03OS43OCA3OS43OC03OS43OHM3OS43OSAzNS4zOCA3OS43OSA3OS43OGMwIDM1LjM4LTIzLjYgNjUuOTEtNTUuNSA3NS42MiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type OnesignalLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** OneSignal, brand colour #E44A49. */
export function OnesignalLogo({ size = 48, variant = "icon", color = "currentColor", alt = "OneSignal", style, ...props }: OnesignalLogoProps) {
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

export default OnesignalLogo;
