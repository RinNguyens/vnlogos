// Kiro logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMxMiI+PHRpdGxlPktpcm88L3RpdGxlPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik00OS40IDI0MS4yYy0zMi4yIDcxLjMgMzYuMyA4OS4yIDg2LjkgNDcuNCAxNC44IDQ2LjkgNzAuNiAxMiA5MC42LTI0LjMgNDQtODAgMjYuMy0xNjEuNSAyMS43LTE3OC4zLTMxLjMtMTE0LjctMTg4LTExNC44LTIxNC45LjYtNi4zIDIwLjItNi40IDQzLjEtMTAgNjctMS43IDEyLTMgMTkuNy03LjcgMzIuMy0yLjYgNy4zLTYuMyAxMy44LTEyLjEgMjQuNi05IDE3LTUuMiA0OS42IDQxLjEgMzIuN3oiLz48cGF0aCBkPSJNMTQyLjQgMTM1LjZjLTEyLjkgMC0xNC44LTE1LjMtMTQuOC0yNC41cTAtMTIuNSA0LjMtMTkgMy44LTUuNCAxMC41LTUuNWM2LjcgMCA4LjMgMS45IDExIDUuNmEzMiAzMiAwIDAgMSA0LjggMTljMCAxNS4zLTYgMjQuNC0xNS44IDI0LjRtNTIuOSAwYy0xMi45IDAtMTQuOC0xNS4zLTE0LjgtMjQuNXEwLTEyLjUgNC4zLTE5IDMuNy01LjQgMTAuNS01LjVjNi44IDAgOC4zIDEuOSAxMSA1LjZhMzIgMzIgMCAwIDEgNC44IDE5YzAgMTUuMy02IDI0LjQtMTUuOCAyNC40Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMxMiI+PHRpdGxlPktpcm88L3RpdGxlPjxwYXRoIGZpbGw9IiMwYTBhMGEiIGQ9Ik00OS40IDI0MS4yYy0zMi4yIDcxLjMgMzYuMyA4OS4yIDg2LjkgNDcuNCAxNC44IDQ2LjkgNzAuNiAxMiA5MC42LTI0LjMgNDQtODAgMjYuMy0xNjEuNSAyMS43LTE3OC4zLTMxLjMtMTE0LjctMTg4LTExNC44LTIxNC45LjYtNi4zIDIwLjItNi40IDQzLjEtMTAgNjctMS43IDEyLTMgMTkuNy03LjcgMzIuMy0yLjYgNy4zLTYuMyAxMy44LTEyLjEgMjQuNi05IDE3LTUuMiA0OS42IDQxLjEgMzIuN3oiLz48cGF0aCBkPSJNMTQyLjQgMTM1LjZjLTEyLjkgMC0xNC44LTE1LjMtMTQuOC0yNC41cTAtMTIuNSA0LjMtMTkgMy44LTUuNCAxMC41LTUuNWM2LjcgMCA4LjMgMS45IDExIDUuNmEzMiAzMiAwIDAgMSA0LjggMTljMCAxNS4zLTYgMjQuNC0xNS44IDI0LjRtNTIuOSAwYy0xMi45IDAtMTQuOC0xNS4zLTE0LjgtMjQuNXEwLTEyLjUgNC4zLTE5IDMuNy01LjQgMTAuNS01LjVjNi44IDAgOC4zIDEuOSAxMSA1LjZhMzIgMzIgMCAwIDEgNC44IDE5YzAgMTUuMy02IDI0LjQtMTUuOCAyNC40Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMzEyIj48ZGVmcz48bWFzayBpZD0ia2lyby1tb25vLWN1dCIgd2lkdGg9IjI1NiIgaGVpZ2h0PSIzMTIiIHg9IjAiIHk9IjAiIG1hc2tVbml0cz0idXNlclNwYWNlT25Vc2UiPjx0aXRsZT5LaXJvPC90aXRsZT48cGF0aCBmaWxsPSIjZmZmIiBkPSJNNDkuNCAyNDEuMmMtMzIuMiA3MS4zIDM2LjMgODkuMiA4Ni45IDQ3LjQgMTQuOCA0Ni45IDcwLjYgMTIgOTAuNi0yNC4zIDQ0LTgwIDI2LjMtMTYxLjUgMjEuNy0xNzguMy0zMS4zLTExNC43LTE4OC0xMTQuOC0yMTQuOS42LTYuMyAyMC4yLTYuNCA0My4xLTEwIDY3LTEuNyAxMi0zIDE5LjctNy43IDMyLjMtMi42IDcuMy02LjMgMTMuOC0xMi4xIDI0LjYtOSAxNy01LjIgNDkuNiA0MS4xIDMyLjd6Ii8+PHBhdGggZD0iTTE0Mi40IDEzNS42Yy0xMi45IDAtMTQuOC0xNS4zLTE0LjgtMjQuNXEwLTEyLjUgNC4zLTE5IDMuOC01LjQgMTAuNS01LjVjNi43IDAgOC4zIDEuOSAxMSA1LjZhMzIgMzIgMCAwIDEgNC44IDE5YzAgMTUuMy02IDI0LjQtMTUuOCAyNC40bTUyLjkgMGMtMTIuOSAwLTE0LjgtMTUuMy0xNC44LTI0LjVxMC0xMi41IDQuMy0xOSAzLjctNS40IDEwLjUtNS41YzYuOCAwIDguMyAxLjkgMTEgNS42YTMyIDMyIDAgMCAxIDQuOCAxOWMwIDE1LjMtNiAyNC40LTE1LjggMjQuNCIvPjwvbWFzaz48L2RlZnM+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMCAwaDI1NnYzMTJIMHoiIG1hc2s9InVybCgja2lyby1tb25vLWN1dCkiLz48L3N2Zz4K\") center / contain no-repeat";

export type KiroLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Kiro. */
export function KiroLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Kiro", style, ...props }: KiroLogoProps) {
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

export default KiroLogo;
