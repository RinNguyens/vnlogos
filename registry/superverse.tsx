// SuperVerse logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9InN1cGVydmVyc2UtYyI+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1IiByPSIxMjUiLz48L2NsaXBQYXRoPjwvZGVmcz48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIgZmlsbD0iIzIzMWYyMCIvPjxnIGNsaXAtcGF0aD0idXJsKCNzdXBlcnZlcnNlLWMpIj48cGF0aCBmaWxsPSIjNzJmMzk1IiBkPSJNNzMuNSAzNy44Yy0uNy4zLTI3LjYgMjctMjguMSAyOC0uNC42LS40IDQuNC0uNCAyNS43IDAgMTcgMCAyNS4yLS4zIDI1LjctLjEuMy0yLjkgMy4zLTYgNi41LTMuMyAzLjMtNiA2LjMtNi4zIDYuNy0uNC44LS40IDIuNi0uNCAxNy42djE2LjhsLjYuNi42LjZoMTYuNXExNi42IDAgMTcuMi0uM2MuOC0uMiAyNy0yNi4yIDI3LjUtMjcuMi4zLS42LjMtNC42LjMtMjYgMC0yMi43LjEtMjUuMy41LTI2IC4yLS41IDMuMy0zLjggNi44LTcuM2w2LjQtNi41VjM4LjhjLS40LTEuMy0uNi0xLjMtMTgtMS4zLTEwIDAtMTYuNS4xLTE2LjkuM203My45IDRjLTEuMy42LTQ2LjcgNDYtNDcuMSA0N3EtLjMuNS0uMyAyNmMwIDIxLjQgMCAyNS4zLS4zIDI1LjktLjIuNC03LjQgNy43LTE2IDE2LjJBNjA5IDYwOSAwIDAgMCA2Ny45IDE3M2MtLjIuNS0uMyAzLjMtLjMgMTcuNyAwIDE2LjYgMCAxNyAuNSAxNy40LjUuNi44LjYgMTYuOS42YTExMCAxMTAgMCAwIDAgMTcuMy0uNGMxLS41IDQ2LjgtNDYgNDcuNS00Ny4yLjMtLjYuMy00LjUuMy0yNiAwLTIxLjQgMC0yNS4zLjMtMjUuOWwxNi0xNi4yQTYwOSA2MDkgMCAwIDAgMTgyIDc3Yy4zLS42LjQtMy40LjQtMTcuNyAwLTE2LjcgMC0xNy0uNS0xNy41LS44LS44LTMzLS44LTM0LjYgMG0zNS41IDQyLjZjLTEgLjUtMjcgMjYuNi0yNy41IDI3LjUtLjMuNy0uNCA0LjEtLjQgMjYgMCAyMS4zIDAgMjUuMi0uMyAyNS44LS4yLjQtMy4xIDMuNC02LjQgNi43bC02LjUgNi43Yy0uNC44LS41IDMzLjYgMCAzNC40cS4xLjUgMSAuN2MxIC40IDMyLjYuNCAzMy42IDAgLjgtLjIgMjcuNy0yNyAyOC4zLTI4IC4zLS42LjMtNC41LjMtMjYgMC0yMS40IDAtMjUuMy4zLTI1LjlsNi02LjNjMy43LTMuNSA2LTYgNi4yLTYuNi41LTEgLjUtMiAuNS0xNy42Vjg1LjJsLS42LS42LS42LS42aC0xNi42YTk3IDk3IDAgMCAwLTE3LjMuNCIvPjwvZz48L3N2Zz4K";

export type SuperverseLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** SuperVerse, brand colour #72F395. */
export function SuperverseLogo({ size = 48, alt = "SuperVerse", style, ...props }: SuperverseLogoProps) {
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

export default SuperverseLogo;
