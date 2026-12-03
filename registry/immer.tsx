// Immer logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE0NSI+PHRpdGxlPmltbWVyPC90aXRsZT48cGF0aCBmaWxsPSIjMDBlN2MzIiBkPSJNMTg5LjcyNyAwYzIyLjU3NSAwIDQ1LjE1IDE0LjAyMiA1NC41MzYgNDEuNzQyYTMzLjEgMzMuMSAwIDAgMC0xMi40NzctMi40MTIgMzMuMiAzMy4yIDAgMCAwLTE0LjE3NyAzLjE1NWMtNi40MTctMTMuNTgtMTcuODI2LTE4Ljg0Ni0yOS43MjItMTguODQ2LTE1LjU4NSAwLTMwLjIzNyAxNi40MTYtNDYuMjA5IDQxLjM0OHEuOTA0IDEuMjUzIDEuODEzIDIuNTJsMS4wMTUgMS40MTIuNTA4LjcwNyAxLjAyIDEuNDE5IDEuMDI1IDEuNDIxIDEuMDI4IDEuNDIyYzEzLjU1NSAxOC43MTUgMjguMDM2IDM3LjE0NSA0Mi4yMjIgMzcuMTQ1IDEwLjg4MyAwIDE0LjEyNC0yLjI0MSAyMi4wNDctMTEuMTY4YTMzLjMgMzMuMyAwIDAgMCAxOS40MyA2LjIzNWMzLjg5NyAwIDcuNjQ0LS42NjggMTEuMTMxLTEuODk2LjM0NS0uMDEuNjE1LS4wMzIuNzk4LS4wODYtOS44NzMgMjUuNzgzLTM0LjExNSAzOS45OTktNTUuNzEgMzkuOTk5LTI2LjU5IDAtNDUuMjYzLTI0LjEwMS02My45MTItNTAuMzc4LTE3IDI3LjI5Ni0zNC4xMjYgNDkuMjAzLTU4Ljk0IDQ5LjIwMy0yMS43NjcgMC00My41MzQtMTMuMDQxLTUzLjQ3LTM4LjgyMy4xMTguMDMzLjI4LjA2NS40NzQuMDg3YTMzLjIgMzMuMiAwIDAgMCAxMS4wOTggMS44OTQgMzMuMiAzMy4yIDAgMCAwIDE1LjA2MS0zLjU4N2M2LjU2NyAxMi4wNTIgMTcuNDE4IDE2Ljc5MSAyOC42ODggMTYuNzkxIDE0LjgwMiAwIDMyLjMzLTIwLjM3MiA0NS45ODUtNDEuMjY1LTE4Ljc4NC0yNi40NDItMzMuNTktNDUuNTc3LTUwLTQ2LjEyOS04LjEyOC0uMjctMTUuNTg3IDQuNjY0LTIxLjQxMiAxMi45MDJhMzMuMiAzMy4yIDAgMCAwLTE4LjMyMi01LjQ4MiAzMy4zIDMzLjMgMCAwIDAtOS45NzkgMS41MThDMjIuNzYgMTMuNzIxIDQ0LjkxNiAwIDY3LjA3IDBjMjYuMDI1IDAgNDQuMTYxIDIzLjQyOSA2My4xOCA0OS4zNjVDMTQ2LjQyIDIzLjAyNiAxNjQuODI3IDAgMTg5LjcyNyAwTTI0LjIyIDQ4LjQ4MmMxMy4zNzYgMCAyNC4yMiAxMC44NDggMjQuMjIgMjQuMjMgMCAxMy4zOC0xMC44NDQgMjQuMjI4LTI0LjIyIDI0LjIyOFMwIDg2LjA5MyAwIDcyLjcxMXMxMC44NDMtMjQuMjI5IDI0LjIyLTI0LjIyOW0yMDcuNTYyIDBjMTMuMzc2IDAgMjQuMjE5IDEwLjg0OCAyNC4yMTkgMjQuMjMgMCAxMy4zOC0xMC44NDMgMjQuMjI4LTI0LjIyIDI0LjIyOC0xMy4zNzUgMC0yNC4yMTktMTAuODQ3LTI0LjIxOS0yNC4yMjlzMTAuODQ0LTI0LjIyOSAyNC4yMi0yNC4yMjkiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMi4yNyAxNC4zMzNhMi4yNzIgMi4yNzIgMCAwIDEgMC00LjU0MyAyLjI3MiAyLjI3MiAwIDAgMSAwIDQuNTQzbTE5LjQ2Ljg1OGEzLjEyIDMuMTIgMCAwIDEtMS44MjItLjU4NGMtLjc0My44MzctMS4wNDYgMS4wNDctMi4wNjcgMS4wNDctMS41NDEgMC0zLjEyLTIuMzItNC41NTgtNC4zMTUgMS40OTctMi4zMzUgMi44Ny0zLjg3OCA0LjMzMS0zLjg3OCAxLjExNSAwIDIuMTg1LjQ5MyAyLjc4NyAxLjc2N2EzLjEgMy4xIDAgMCAxIDEuMzI5LS4yOTYgMy4xIDMuMSAwIDAgMSAxLjE3LjIyNmMtLjg4LTIuNTk5LTIuOTk3LTMuOTEzLTUuMTEzLTMuOTEzLTIuMzM1IDAtNC4wNiAyLjE2LTUuNTc2IDQuNjI5LTEuNzgzLTIuNDMyLTMuNDgzLTQuNjMtNS45MjMtNC42My0yLjA3NyAwLTQuMTU0IDEuMjg3LTUuMDQ0IDMuODNhMy4xIDMuMSAwIDAgMSAuOTM2LS4xNDIgMy4xIDMuMSAwIDAgMSAxLjcxOC41MTRjLjU0Ni0uNzczIDEuMjQ1LTEuMjM1IDIuMDA3LTEuMjEgMS41MzcuMDUyIDIuOTI4IDEuODUgNC42ODcgNC4zMjUtMS4yOCAxLjk1OS0yLjkyMyAzLjg2OC00LjMxIDMuODY4LTEuMDU3IDAtMi4wNzQtLjQ0NC0yLjY5LTEuNTc0YTMuMSAzLjEgMCAwIDEtMS40MTIuMzM2Yy0uMzcxLjAwNy0uNzM0LS4wNzctMS4wODUtLjE4NS45MzIgMi40MTcgMi45NzIgMy42NCA1LjAxMyAzLjY0IDIuMzI2IDAgMy45MzEtMi4wNTYgNS41MjUtNC42MTUgMS43NDggMi40NjQgMy41IDQuNzI0IDUuOTkyIDQuNzI0IDIuMDI1IDAgNC4yOTctMS4zMzMgNS4yMjMtMy43NS0uMzU4LjA4OC0uNzI0LjItMS4xMTguMTg2bTAtNS40MDFhMi4yNzIgMi4yNzIgMCAwIDAgMCA0LjU0MyAyLjI3MiAyLjI3MiAwIDAgMCAwLTQuNTQzIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type ImmerLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Immer, brand colour #00E7C3. */
export function ImmerLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Immer", style, ...props }: ImmerLogoProps) {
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

export default ImmerLogo;
