// Logseq logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM4NWM4YzgiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE5LjMgOS44MzhjLTIuNjc3LTEuMzY2LTUuNDY3LTEuNTYtOC4zMTYtLjYwNy0xLjczOC41OC0zLjE5NyAxLjU4LTQuMjY3IDMuMDg4LTEuMDMxIDEuNDUyLTEuNDUgMy4wNzEtMS4xODQgNC44MzcuMjY4IDEuNzgxIDEuMTY0IDMuMjI4IDIuNTA1IDQuNEM5Ljk2IDIzLjIzMSAxMi4yNCAyMy45NDIgMTUuMDkyIDI0Yy40MS0uMDUzIDEuMTU3LS4xMDMgMS44ODMtLjI1NSAyLjAwNC0uNDE4IDMuNzU0LTEuMzI1IDUuMDgtMi45MTUgMS42MjEtMS45NDIgMi4xMDgtNC4xNDggMS4yNzItNi41NjItLjcwNC0yLjAzNC0yLjEzOC0zLjQ2Ny00LjAyNy00LjQzTTcuNTE1IDYuMjk1Yy41MDctMi4xNjItLjg4LTQuNjY0LTIuOTg4LTUuMzctMS4xMDYtLjM3LTIuMTU2LS4yNjctMy4wNzUuNDkyQy42MSAyLjExNC4yOTQgMy4wNjQuMjcxIDQuMTQ2Yy4wMDkuMTM1LjAxNi4yODUuMDI5LjQzNS4wMS4xMDIuMDIxLjIwNS4wNDIuMzA1LjM1MSAxLjcwMyAxLjI2MiAyLjk4IDIuOSAzLjYzNiAxLjkxMi43NjYgMy44MDgtLjI0NCA0LjI3My0yLjIyN200LjA2NC0xLjE0NmMxLjA3NS4zNzcgMi4xNTIuMzEgMy4yMi0uMDMzLjk0LS4zIDEuNzU1LS43OTMgMi4zNDEtMS42MDkuODAzLTEuMTE3LjUtMi4zODctLjcxNy0zLjAyNy0uNi0uMzE3LTEuMjQ2LS40MzgtMS45MjctLjQ4LS40Ny4wNzYtLjk1LjExNy0xLjQxLjIzNC0xLjA2OC4yNy0yLjAwMi43ODEtMi42NTMgMS43LS40OTUuNjk3LS42NCAxLjQ1LS4xNzQgMi4yMjcuMzAzLjUwNC43NzkuNzk5IDEuMzIuOTg4Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTkuMyA5Ljg0YTEwLjQgMTAuNCAwIDAgMC04LjMyLS42IDguMyA4LjMgMCAwIDAtNC4yNiAzLjA4IDYuNCA2LjQgMCAwIDAtMS4xOSA0Ljg0IDcuMiA3LjIgMCAwIDAgMi41IDQuNGMxLjkzIDEuNjcgNC4yMSAyLjM4IDcuMDYgMi40NC40MS0uMDUgMS4xNi0uMSAxLjg5LS4yNWE4LjcgOC43IDAgMCAwIDUuMDgtMi45MiA2LjQgNi40IDAgMCAwIDEuMjctNi41NiA3LjggNy44IDAgMCAwLTQuMDMtNC40M003LjUyIDYuM2E0LjggNC44IDAgMCAwLTMtNS4zNyAzIDMgMCAwIDAtMy4wNy40OUEzLjQgMy40IDAgMCAwIC4yNyA0LjE1bC4wMy40My4wNC4zYTQuNyA0LjcgMCAwIDAgMi45IDMuNjQgMy4wNyAzLjA3IDAgMCAwIDQuMjctMi4yM200LjA3LTEuMTRhNSA1IDAgMCAwIDMuMjItLjAzYy45NC0uMyAxLjc1LS44IDIuMzQtMS42MS44LTEuMTIuNS0yLjM5LS43Mi0zLjAzQTUgNSAwIDAgMCAxNC41IDBjLS40Ny4wOC0uOTUuMTItMS40MS4yMy0xLjA3LjI3LTIgLjc4LTIuNjYgMS43LS41LjctLjY0IDEuNDUtLjE3IDIuMjMuMy41Ljc4LjggMS4zMi45OSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type LogseqLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Logseq, brand colour #85C8C8. */
export function LogseqLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Logseq", style, ...props }: LogseqLogoProps) {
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

export default LogseqLogo;
