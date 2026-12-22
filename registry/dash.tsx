// Dash logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjMGM5MGRmIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xMTQuOSA2LjVhMTE4LjggMTE4LjggMCAxIDAgMTguMyAyMzYuOUExMTguOCAxMTguOCAwIDAgMCAxMTQuOSA2LjVtMTkuNSAyLjJhMTcwIDE3MCAwIDAgMSAxNSAyLjMgMTI0IDEyNCAwIDAgMSA1MS4yIDI1LjhBMTE5IDExOSAwIDAgMSAyMzQgODZhMTE5IDExOSAwIDAgMSAzLjggNjUuMiAxMTcgMTE3IDAgMCAxLTkzLjYgODguOGwtMyAuNWExMTUgMTE1IDAgMCAxLTk5LTMyLjJBMTEzIDExMyAwIDAgMSA5IDE0My41bC0uNC0yLjFhMTQwIDE0MCAwIDAgMSAuNC0zNS4zQTExNi43IDExNi43IDAgMCAxIDEzNC40IDguN005NS40IDY5cS0uNC40LTEgMy41Yy0uMyAxLjctLjcgMy44LTEgNC43bC0uNyA0LTEgNS44Yy0uNyA0LS43IDQuNi0uMSA1bDI2IC4zYzI3LjUuMSAyNy44LjEgMzMgMS40cTExLjQgMyAxNCAxM2E0NyA0NyAwIDAgMS0xLjEgMjBsLTEgMy44cS0zLjYgMTYuMy0xNC40IDIyLjJjLTIuNyAxLjUtNi42IDMtOS4zIDMuNi02LjMgMS4zLTUuMSAxLjMtMzMgMS40LTI5LjUuMi0yNi41IDAtMjYuOCAyLjRsLS43IDMuOC0yLjQgMTNjLS41IDMtLjYgNC0uMyA0LjIuNC40IDU3LjQuNCA2Mi41IDBhNTMgNTMgMCAwIDAgMzcuNi0xNy45IDYyIDYyIDAgMCAwIDEzLjktMjYuOGwuOS0zLjJhMTM2IDEzNiAwIDAgMCAyLjktMTguM2MuNS01LjYuNS02LjUuMi0xMC4xYTQwIDQwIDAgMCAwLTQuMS0xNi45cS03LjQtMTQuNS0yNy43LTE4Yy02LjktMS4yLTYuNS0xLjItMzctMS4zLTI4LjEtLjEtMjktLjEtMjkuNC40bS0yNS4xIDQ0LjNjLTcuOSAxLjEtMTEuMiA0LjYtMTMuNSAxNC0xLjYgNi41LTIgOC41LTEuOCA5IC4zLjMgMi43LjMgMjcuMy40IDI2LjEgMCAyNy4yIDAgMjkuMy0uNHE0LjItMSA2LjktMy43YzIuNS0yLjUgMy41LTUgNS43LTE0LjggMS00IDEtNC4xLjUtNC40UzEyMCAxMTMgOTggMTEzYy0xNC40IDAtMjcgLjItMjcuNy4zIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTExNC45IDYuNWExMTguOCAxMTguOCAwIDEgMCAxOC4zIDIzNi45QTExOC44IDExOC44IDAgMCAwIDExNC45IDYuNW0xOS41IDIuMmExNzAgMTcwIDAgMCAxIDE1IDIuMyAxMjQgMTI0IDAgMCAxIDUxLjIgMjUuOEExMTkgMTE5IDAgMCAxIDIzNCA4NmExMTkgMTE5IDAgMCAxIDMuOCA2NS4yIDExNyAxMTcgMCAwIDEtOTMuNiA4OC44bC0zIC41YTExNSAxMTUgMCAwIDEtOTktMzIuMkExMTMgMTEzIDAgMCAxIDkgMTQzLjVsLS40LTIuMWExNDAgMTQwIDAgMCAxIC40LTM1LjNBMTE2LjcgMTE2LjcgMCAwIDEgMTM0LjQgOC43TTk1LjQgNjlxLS40LjQtMSAzLjVjLS4zIDEuNy0uNyAzLjgtMSA0LjdsLS43IDQtMSA1LjhjLS43IDQtLjcgNC42LS4xIDVsMjYgLjNjMjcuNS4xIDI3LjguMSAzMyAxLjRxMTEuNCAzIDE0IDEzYTQ3IDQ3IDAgMCAxLTEuMSAyMGwtMSAzLjhxLTMuNiAxNi4zLTE0LjQgMjIuMmMtMi43IDEuNS02LjYgMy05LjMgMy42LTYuMyAxLjMtNS4xIDEuMy0zMyAxLjQtMjkuNS4yLTI2LjUgMC0yNi44IDIuNGwtLjcgMy44LTIuNCAxM2MtLjUgMy0uNiA0LS4zIDQuMi40LjQgNTcuNC40IDYyLjUgMGE1MyA1MyAwIDAgMCAzNy42LTE3LjkgNjIgNjIgMCAwIDAgMTMuOS0yNi44bC45LTMuMmExMzYgMTM2IDAgMCAwIDIuOS0xOC4zYy41LTUuNi41LTYuNS4yLTEwLjFhNDAgNDAgMCAwIDAtNC4xLTE2LjlxLTcuNC0xNC41LTI3LjctMThjLTYuOS0xLjItNi41LTEuMi0zNy0xLjMtMjguMS0uMS0yOS0uMS0yOS40LjRtLTI1LjEgNDQuM2MtNy45IDEuMS0xMS4yIDQuNi0xMy41IDE0LTEuNiA2LjUtMiA4LjUtMS44IDkgLjMuMyAyLjcuMyAyNy4zLjQgMjYuMSAwIDI3LjIgMCAyOS4zLS40cTQuMi0xIDYuOS0zLjdjMi41LTIuNSAzLjUtNSA1LjctMTQuOCAxLTQgMS00LjEuNS00LjRTMTIwIDExMyA5OCAxMTNjLTE0LjQgMC0yNyAuMi0yNy43LjMiLz48L3N2Zz4K\") center / contain no-repeat";

export type DashLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Dash, brand colour #0C90DF. */
export function DashLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Dash", style, ...props }: DashLogoProps) {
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

export default DashLogo;
