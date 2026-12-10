// Railway logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPlJhaWx3YXk8L3RpdGxlPjxwYXRoIGZpbGw9IiMxMDBmMTMiIGQ9Ik0xMS4yNTQgMTgxLjA3N2gyMzMuMDg4QzIyNC4xMzIgMjI1LjI0OSAxNzkuNjQzIDI1NiAxMjcuODY1IDI1NmMtODYuNjMtMS4zMDgtMTE2LjYxLTc0LjkyMy0xMTYuNjEtNzQuOTIzTTEyNy44NjQgMEMxOTguNjMzIDAgMjU2IDU3LjMzOSAyNTYgMTI4LjA1NGExMjcuNiAxMjcuNiAwIDAgMS02LjUyNCA0MC4xNjRINi44MThhMTQxIDE0MSAwIDAgMS0yLjY0NS05LjQzN0gxODEuOTRjMTEuMzU4IDAgMjAuNzM3LTUuODEyIDI1LjA5Ni0xNS41NTQgNC43MzYtMTAuNiAyLjczMi0yMS42NjUtNC4yMzMtMzEuMjktNy41MzUtMTAuNDA2LTIwLjE3NC0yNS4wMTItMjguOTI4LTMxLjYzLTE2LjEyNi0xMi4yMDEtMzYuNjIyLTEzLjk5MS01My4yOTctMTQuNTQ3bC00Ljc4Ny0uMTc3Yy03LjczMS0uMzIzLTkuMjAyLS41LTQ4Ljc4LS41di4wMTRjLS4wMDcgMC0zMy40OS4wMi01MC42ODMuMDU2QzM4LjMyOCAyNi4yOSA3OS45ODggMCAxMjcuODY0IDBNLjEgMTM1LjQyNGgxOTUuODgzYy0xLjQ2NiA1LjY3Ni01Ljk4IDEwLjI1LTE0LjA0MSAxMC4yNUgxLjA5NGMtLjQ2Ni0zLjM3LS43OS02Ljc4Ny0uOTk0LTEwLjI1bTY2Ljg3NS01Ny40OWMzMy45NDcgMCAzOS43My4xNDEgNDguMjU5LjQ5MiAyNS41OCAxLjA5IDQzLjQ2Mi0yLjYzMyA3Ni43MDUgNDAuMzE1LjkyIDEuMTcgMS44MzIgMi4zNjYgMi41MSAzLjY5M0gwYy4xODItNC4zMTQuNTgtOC42MTYgMS4xODktMTIuODloMTAyLjIxVjk2LjU2N0gzLjc1OGMxLjE2OS01LjMgMy41Ny0xMS44MTQgNi4wNi0xOC41MzUgMTkuMjM2LS4wNTIgMzguOTg4LS4wOTggNTcuMTU4LS4wOTgiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPlJhaWx3YXk8L3RpdGxlPjxwYXRoIGZpbGw9IiNmZmZmZmYiIGQ9Ik0xMS4yNTQgMTgxLjA3N2gyMzMuMDg4QzIyNC4xMzIgMjI1LjI0OSAxNzkuNjQzIDI1NiAxMjcuODY1IDI1NmMtODYuNjMtMS4zMDgtMTE2LjYxLTc0LjkyMy0xMTYuNjEtNzQuOTIzTTEyNy44NjQgMEMxOTguNjMzIDAgMjU2IDU3LjMzOSAyNTYgMTI4LjA1NGExMjcuNiAxMjcuNiAwIDAgMS02LjUyNCA0MC4xNjRINi44MThhMTQxIDE0MSAwIDAgMS0yLjY0NS05LjQzN0gxODEuOTRjMTEuMzU4IDAgMjAuNzM3LTUuODEyIDI1LjA5Ni0xNS41NTQgNC43MzYtMTAuNiAyLjczMi0yMS42NjUtNC4yMzMtMzEuMjktNy41MzUtMTAuNDA2LTIwLjE3NC0yNS4wMTItMjguOTI4LTMxLjYzLTE2LjEyNi0xMi4yMDEtMzYuNjIyLTEzLjk5MS01My4yOTctMTQuNTQ3bC00Ljc4Ny0uMTc3Yy03LjczMS0uMzIzLTkuMjAyLS41LTQ4Ljc4LS41di4wMTRjLS4wMDcgMC0zMy40OS4wMi01MC42ODMuMDU2QzM4LjMyOCAyNi4yOSA3OS45ODggMCAxMjcuODY0IDBNLjEgMTM1LjQyNGgxOTUuODgzYy0xLjQ2NiA1LjY3Ni01Ljk4IDEwLjI1LTE0LjA0MSAxMC4yNUgxLjA5NGMtLjQ2Ni0zLjM3LS43OS02Ljc4Ny0uOTk0LTEwLjI1bTY2Ljg3NS01Ny40OWMzMy45NDcgMCAzOS43My4xNDEgNDguMjU5LjQ5MiAyNS41OCAxLjA5IDQzLjQ2Mi0yLjYzMyA3Ni43MDUgNDAuMzE1LjkyIDEuMTcgMS44MzIgMi4zNjYgMi41MSAzLjY5M0gwYy4xODItNC4zMTQuNTgtOC42MTYgMS4xODktMTIuODloMTAyLjIxVjk2LjU2N0gzLjc1OGMxLjE2OS01LjMgMy41Ny0xMS44MTQgNi4wNi0xOC41MzUgMTkuMjM2LS4wNTIgMzguOTg4LS4wOTggNTcuMTU4LS4wOTgiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNLjExMyAxMC4yN0ExMyAxMyAwIDAgMCAwIDExLjQ4aDE4LjIzYTIuMyAyLjMgMCAwIDAtLjIzNS0uMzQ3Yy0zLjExNy00LjAyNy00Ljc5My0zLjY3Ny03LjE5LTMuNzgtLjgtLjAzNC0xLjM0LS4wNDgtNC41MjQtLjA0OC0xLjcwNCAwLTMuNTU1LjAwNS01LjM1OC4wMS0uMjM0LjYzLS40NTkgMS4yNC0uNTY3IDEuNzM3aDkuMzQydjEuMjE2SC4xMTN6bTE4LjI2IDIuNDI2SC4wMDlxLjAyOS40ODguMDk0Ljk2MWgxNi45NTVjLjc1NCAwIDEuMTc5LS40MjkgMS4zMTUtLjk2em0tMTcuMzE4IDQuMjhzMi44MSA2LjkwMiAxMC45MyA3LjAyNGM0Ljg1NSAwIDkuMDI3LTIuODgzIDEwLjkyLTcuMDI0SDEuMDU2ek0xMS45ODggMEM3LjUgMCAzLjU5MyAyLjQ2NiAxLjUzMSA2LjEwOGw0Ljc1LS4wMDV2LS4wMDJjMy43MSAwIDMuODQ5LjAxNiA0LjU3My4wNDdsLjQ0OC4wMTZjMS41NjMuMDUyIDMuNDg1LjIyIDQuOTk2IDEuMzY0LjgyLjYyMSAyLjAwNyAxLjk5IDIuNzEyIDIuOTY1LjY1NC45MDIuODQyIDEuOTQuMzk2IDIuOTM0LS40MDguOTE0LTEuMjg5IDEuNDU4LTIuMzUzIDEuNDU4SC4zOTFzLjA5OS40Mi4yNDkuODg2aDIyLjc0OEExMiAxMiAwIDAgMCAyNCAxMi4wMDVDMjQgNS4zNzcgMTguNjIxIDAgMTEuOTg4IDAiLz48L3N2Zz4K\") center / contain no-repeat";

export type RailwayLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Railway, brand colour #0B0D0E. */
export function RailwayLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Railway", style, ...props }: RailwayLogoProps) {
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

export default RailwayLogo;
