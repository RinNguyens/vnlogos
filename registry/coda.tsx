// Coda logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3NSI+PHRpdGxlPkNvZGE8L3RpdGxlPjxwYXRoIGZpbGw9IiNmNDZhNTQiIGQ9Ik0yMzMuMDY1IDBIMjIuOTE1QzEwLjI5Mi4wMjMuMDU3IDEwLjIzIDAgMjIuODUxVjI1MS40MmMuMDU4IDEyLjYyOCAxMC4zIDIyLjg0IDIyLjkyOCAyMi44NThoMjEwLjE1YzEyLjYyNy0uMDE5IDIyLjg2OC0xMC4yMzIgMjIuOTIyLTIyLjg1OHYtMTAuNjYxYy0uMzg0LTEzLjcyLS43NjgtNDIuMjg5LS43NjgtNTUuMjQgMC03LjI0LTUuMzQ4LTEzLjMzNS0xMi4yMjUtMTMuMzM1LTcuNjQ1IDAtMTIuNjEgNC41NzMtMTYuNDI4IDguMzc4LTExLjQ2NCAxMC4yOTEtMjguNjYgMTIuMTk3LTQzLjU2NiA5LjUzLTYuODctMS41MjktMTMuMzctMy40MjgtMTguNzExLTYuODU2LTE2LjQzNS05LjUzLTI3LjEzMS0yNy40MzEtMjcuMTMxLTQ2LjQ3NyAwLTE5LjA0NyAxMC42OTYtMzYuNTcgMjcuMTI0LTQ2LjQ3OCA1LjczMi0zLjQyOCAxMi4yMzItNS4zMzQgMTguNzI1LTYuODU2IDE0LjUyMi0yLjY2NyAzMi4wOTUtLjc2OCA0My41NTkgOS41MjMgNC4yMDMgMy44MTIgOS4xNjcgOC4zNzggMTYuNDI4IDguMzc4IDYuODc3IDAgMTIuMjI1LTYuMDk1IDEyLjIyNS0xMy4zMzUgMC0xMi41NjcuMzg0LTQxLjUyLjc2OC01NS4yMzN2LTkuOTA3QzI1NiAxMC4yODQgMjQ1LjY4MSAwIDIzMy4wNzIgMHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjEuMTk0IDBIMi44MDZBMi4wMSAyLjAxIDAgMCAwIC44IDJ2MjBjMCAxLjEuOTAzIDIgMi4wMDYgMmgxOC4zODhhMi4wMSAyLjAxIDAgMCAwIDIuMDA2LTJ2LS45MzNjLS4wMzMtMS4yLS4wNjctMy43LS4wNjctNC44MzQgMC0uNjMzLS40NjgtMS4xNjYtMS4wNy0xLjE2Ni0uNjY4IDAtMS4xMDMuNC0xLjQzNy43MzMtMS4wMDMuOS0yLjUwOCAxLjA2Ny0zLjgxMi44MzMtLjYwMS0uMTMzLTEuMTctLjMtMS42MzgtLjYtMS40MzgtLjgzMy0yLjM3NC0yLjQtMi4zNzQtNC4wNjYgMC0xLjY2Ny45MzYtMy4yIDIuMzc0LTQuMDY3LjUwMi0uMyAxLjA3LS40NjcgMS42MzgtLjYgMS4yNy0uMjMzIDIuODA5LS4wNjcgMy44MTIuODMzLjM2Ny4zMzQuODAyLjczNCAxLjQzNy43MzQuNjAyIDAgMS4wNy0uNTM0IDEuMDctMS4xNjcgMC0xLjEuMDM0LTMuNjMzLjA2Ny00LjgzM1YyYzAtMS4xLS45MDMtMi0yLjAwNi0yIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type CodaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Coda, brand colour #F46A54. */
export function CodaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Coda", style, ...props }: CodaLogoProps) {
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

export default CodaLogo;
