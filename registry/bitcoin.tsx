// Bitcoin logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJiaXRjb2luLWEiIHgxPSI1MCUiIHgyPSI1MCUiIHkxPSIwJSIgeTI9IjEwMCUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNmOWFhNGIiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNmNzkzMWEiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBmaWxsPSJ1cmwoI2JpdGNvaW4tYSkiIGQ9Ik0yNTIuMiAxNTlBMTI4IDEyOCAwIDEgMSAzLjggOTdhMTI4IDEyOCAwIDAgMSAyNDguNCA2MiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xODkgMTEyYzIuNC0xNy0xMC41LTI2LjEtMjguMy0zMi4ybDUuOC0yMy4xLTE0LTMuNi01LjYgMjIuNS0xMS4zLTIuNSA1LjYtMjIuNi0xNC0zLjUtNS43IDIzLTktMi4xdi0uMUw5My4xIDYzbC0zLjcgMTVzMTAuNCAyLjQgMTAuMiAyLjVjNS43IDEuNCA2LjcgNS4yIDYuNSA4LjJMOTkuNSAxMTVxLjcgMCAxLjUuNWwtMS41LS40LTkuMiAzNi44Yy0uNyAxLjctMi41IDQuMy02LjQgMy4zLjEuMi0xMC4yLTIuNS0xMC4yLTIuNWwtNyAxNiAxOC4zIDQuNyAxMCAyLjYtNS44IDIzLjMgMTQgMy41IDUuOC0yMy4xIDExLjIgMi45LTUuNyAyMyAxNCAzLjUgNS44LTIzLjNjMjQgNC41IDQyIDIuNyA0OS41LTE5IDYuMS0xNy40LS4zLTI3LjUtMTIuOS0zNC4xIDkuMy0yLjEgMTYuMi04LjIgMTgtMjAuNm0tMzIgNDVjLTQuNCAxNy40LTMzLjggOC00My4zIDUuNmw3LjctMzFjOS41IDIuNSA0MC4xIDcuMiAzNS41IDI1LjRtNC40LTQ1LjNjLTQgMTUuOS0yOC40IDcuOC0zNi4zIDUuOGw3LTI4YzggMiAzMy40IDUuNyAyOS4zIDIyLjIiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjMuNjM4IDE0LjkwNGMtMS42MDIgNi40My04LjExMyAxMC4zNC0xNC41NDIgOC43MzZDMi42NyAyMi4wNS0xLjI0NCAxNS41MjUuMzYyIDkuMTA1IDEuOTYyIDIuNjcgOC40NzUtMS4yNDMgMTQuOS4zNThjNi40MyAxLjYwNSAxMC4zNDIgOC4xMTUgOC43MzggMTQuNTQ4em0tNi4zNS00LjYxM2MuMjQtMS41OS0uOTc0LTIuNDUtMi42NC0zLjAzbC41NC0yLjE1My0xLjMxNS0uMzMtLjUyNSAyLjEwN2MtLjM0NS0uMDg3LS43MDUtLjE2Ny0xLjA2NC0uMjVsLjUyNi0yLjEyNy0xLjMyLS4zMy0uNTQgMi4xNjVxLS40MjgtLjEtLjg0LS4ybC0xLjgxNS0uNDUtLjM1IDEuNDA3cy45NzUuMjI1Ljk1NS4yMzZjLjUzNS4xMzYuNjMuNDg2LjYxNS43NjZsLTEuNDc3IDUuOTJjLS4wNzUuMTY2LS4yNC40MDYtLjYxNC4zMTQuMDE1LjAyLS45Ni0uMjQtLjk2LS4yNGwtLjY2IDEuNTEgMS43MS40MjYuOTMuMjQyLS41NCAyLjE5IDEuMzIuMzI3LjU0LTIuMTdjLjM2LjEuNzA1LjE5IDEuMDUuMjczbC0uNTEgMi4xNTQgMS4zMi4zMy41NDUtMi4xOWMyLjI0LjQyNyAzLjkzLjI1NyA0LjY0LTEuNzc0LjU3LTEuNjM3LS4wMy0yLjU4LTEuMjE3LTMuMTk2Ljg1NC0uMTkzIDEuNS0uNzYgMS42OC0xLjkzaC4wMXptLTMuMDEgNC4yMmMtLjQwNCAxLjY0LTMuMTU3Ljc1LTQuMDUuNTNsLjcyLTIuOWMuODk2LjIzIDMuNzU3LjY3IDMuMzMgMi4zN20uNDEtNC4yNGMtLjM3IDEuNDktMi42NjIuNzM1LTMuNDA1LjU1bC42NTQtMi42NGMuNzQ0LjE4IDMuMTM3LjUyNCAyLjc1IDIuMDg0eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type BitcoinLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Bitcoin, brand colour #F7931A. */
export function BitcoinLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Bitcoin", style, ...props }: BitcoinLogoProps) {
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

export default BitcoinLogo;
