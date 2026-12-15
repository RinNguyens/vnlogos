// Invision logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2YwNiIgZD0iTTAgMGgyNTZ2MjU2SDB6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTg3LjEgODIuNGExNC43IDE0LjcgMCAxIDAtMTUtMTQuNyAxNSAxNSAwIDAgMCAxNSAxNC43bS0zMSA3OC44YTUwIDUwIDAgMCAwLTEuMyAxMWMwIDEzIDcgMjEuNiAyMiAyMS42IDEyLjQgMCAyMi40LTcuNCAyOS42LTE5LjNsLTQuNCAxNy43aDI0LjZsMTQtNTYuM3E1LjMtMjEuNSAyMC43LTIxLjdjOC4xIDAgMTMuMiA1LjEgMTMuMiAxMy40cTAgNC0xLjEgOGwtNy4zIDI1LjhhMzkgMzkgMCAwIDAtMS41IDExYzAgMTIuMyA3LjIgMjEuMyAyMi40IDIxLjMgMTMgMCAyMy4yLTguMyAyOS0yOC4zbC05LjctMy43Yy00LjggMTMuNC05IDE1LjgtMTIuMyAxNS44cS01IDAtNS02LjZhMjkgMjkgMCAwIDEgMS02LjhsNy0yNS4zYTU2IDU2IDAgMCAwIDIuNS0xNmMwLTE4LjgtMTEuNC0yOC43LTI1LjMtMjguNy0xMyAwLTI2IDExLjctMzIuNyAyNGw0LjktMjJoLTM3LjZsLTUuMiAxOS40SDEyMWwtMTAuOCA0My4yYy04LjUgMTguOS0yNCAxOS4yLTI2IDE4LjgtMy4zLS44LTUuMy0yLTUuMy02LjJxMC01IDEuNS0xMEw5NyA5Nkg1NS4zTDUwIDExNS40aDE3LjR6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48ZGVmcz48bWFzayBpZD0iaW52aXNpb24tbW9uby1jdXQiIHdpZHRoPSIyNTYiIGhlaWdodD0iMjU2IiB4PSIwIiB5PSIwIiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDI1NnYyNTZIMHoiLz48cGF0aCBkPSJNODcuMSA4Mi40YTE0LjcgMTQuNyAwIDEgMC0xNS0xNC43IDE1IDE1IDAgMCAwIDE1IDE0LjdtLTMxIDc4LjhhNTAgNTAgMCAwIDAtMS4zIDExYzAgMTMgNyAyMS42IDIyIDIxLjYgMTIuNCAwIDIyLjQtNy40IDI5LjYtMTkuM2wtNC40IDE3LjdoMjQuNmwxNC01Ni4zcTUuMy0yMS41IDIwLjctMjEuN2M4LjEgMCAxMy4yIDUuMSAxMy4yIDEzLjRxMCA0LTEuMSA4bC03LjMgMjUuOGEzOSAzOSAwIDAgMC0xLjUgMTFjMCAxMi4zIDcuMiAyMS4zIDIyLjQgMjEuMyAxMyAwIDIzLjItOC4zIDI5LTI4LjNsLTkuNy0zLjdjLTQuOCAxMy40LTkgMTUuOC0xMi4zIDE1LjhxLTUgMC01LTYuNmEyOSAyOSAwIDAgMSAxLTYuOGw3LTI1LjNhNTYgNTYgMCAwIDAgMi41LTE2YzAtMTguOC0xMS40LTI4LjctMjUuMy0yOC43LTEzIDAtMjYgMTEuNy0zMi43IDI0bDQuOS0yMmgtMzcuNmwtNS4yIDE5LjRIMTIxbC0xMC44IDQzLjJjLTguNSAxOC45LTI0IDE5LjItMjYgMTguOC0zLjMtLjgtNS4zLTItNS4zLTYuMnEwLTUgMS41LTEwTDk3IDk2SDU1LjNMNTAgMTE1LjRoMTcuNHoiLz48L21hc2s+PC9kZWZzPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTAgMGgyNTZ2MjU2SDB6IiBtYXNrPSJ1cmwoI2ludmlzaW9uLW1vbm8tY3V0KSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type InvisionLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Invision, brand colour #FF0066. */
export function InvisionLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Invision", style, ...props }: InvisionLogoProps) {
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

export default InvisionLogo;
