// Hoppscotch logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwOTA5MGIiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE1LjYzMiA0Ljc0NmE4Ljg5IDguODkgMCAwIDEgNS4yOSA3LjkzOGMxLjg2NyAxLjQ3IDMuNzIzIDMuNTI3IDIuODYgNS40NjUtLjk2OCAyLjE3NC00LjQxNSAyLjA4NS04LjMzNC45ODVBNy4xMTMgNy4xMTMgMCAwIDEgNS4wNjMgMTQuNTFDMS42MjMgMTIuMzM0LS43NSA5LjgzMi4yMTggNy42NThjLjg2My0xLjkzOSAzLjYzNC0xLjkzNiA1Ljk3NS0xLjUzMmE4Ljg5IDguODkgMCAwIDEgOS40MzktMS4zOE0xLjg2MiA4LjM5Yy0uNDcgMS4wNTYgMi4wNTYgNC4wNTQgOC45NzIgNy4xMzMgNi45MTYgMy4wOCAxMC44MzQgMi45NSAxMS4zMDQgMS44OTQuMzktLjg3NC0xLjIxMi0yLjU1NC0zLjA0Ni0zLjg1Ni0xLjQyNi0xLjAyLTMuMzgtMi4xNDMtNS45MjktMy4yNzgtLjY5NC0uMzA5LS45NjQtMS4xMzMtLjY3My0xLjc4OC4yOTItLjY1NS45MzMtMS4wOTMgMi4yODItMS4xNTYuNjM1LS4wMDIuNzE4LS4xNzguNzQ3LS4zMjkuMDM2LS4yMzMtLjI4Ny0uNDctLjYyLS42MTgtMi42NDctMS4xNzktNS44ODgtLjY4NS04LjEzNCAxLjY4LTIuMTk1LS40OTEtNC41MTQtLjU1Ni00LjkwMy4zMThtMTEuMDgzIDUuNjY2Yy0uMjQuNTQtLjk4LjczNS0xLjY1MS40MzZzLTEuMDItLjk3OS0uNzgtMS41MThjLjI0LS41NC45NzktLjczNSAxLjY1LS40MzZzMS4wMjEuOTc5Ljc4IDEuNTE4em00LjAyIDIuMzI3Yy43MDMuMjAyIDEuNDA0LS4wOTMgMS41NjYtLjY1OC4xNjItLjU2NC0uMjc2LTEuMTg2LS45OC0xLjM4Ny0uNzAyLS4yMDItMS40MDMuMDkzLTEuNTY1LjY1OC0uMTYyLjU2NC4yNzYgMS4xODYuOTggMS4zODd6TTcuMjE4IDkuNzM3Yy42Mi4zODguODcgMS4xMDYuNTU5IDEuNjA0cy0xLjA2Ni41ODgtMS42ODYuMi0uODctMS4xMDUtLjU2LTEuNjA0Yy4zMTItLjQ5OCAxLjA2Ny0uNTg4IDEuNjg3LS4yIi8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmZmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE1LjYzMiA0Ljc0NmE4Ljg5IDguODkgMCAwIDEgNS4yOSA3LjkzOGMxLjg2NyAxLjQ3IDMuNzIzIDMuNTI3IDIuODYgNS40NjUtLjk2OCAyLjE3NC00LjQxNSAyLjA4NS04LjMzNC45ODVBNy4xMTMgNy4xMTMgMCAwIDEgNS4wNjMgMTQuNTFDMS42MjMgMTIuMzM0LS43NSA5LjgzMi4yMTggNy42NThjLjg2My0xLjkzOSAzLjYzNC0xLjkzNiA1Ljk3NS0xLjUzMmE4Ljg5IDguODkgMCAwIDEgOS40MzktMS4zOE0xLjg2MiA4LjM5Yy0uNDcgMS4wNTYgMi4wNTYgNC4wNTQgOC45NzIgNy4xMzMgNi45MTYgMy4wOCAxMC44MzQgMi45NSAxMS4zMDQgMS44OTQuMzktLjg3NC0xLjIxMi0yLjU1NC0zLjA0Ni0zLjg1Ni0xLjQyNi0xLjAyLTMuMzgtMi4xNDMtNS45MjktMy4yNzgtLjY5NC0uMzA5LS45NjQtMS4xMzMtLjY3My0xLjc4OC4yOTItLjY1NS45MzMtMS4wOTMgMi4yODItMS4xNTYuNjM1LS4wMDIuNzE4LS4xNzguNzQ3LS4zMjkuMDM2LS4yMzMtLjI4Ny0uNDctLjYyLS42MTgtMi42NDctMS4xNzktNS44ODgtLjY4NS04LjEzNCAxLjY4LTIuMTk1LS40OTEtNC41MTQtLjU1Ni00LjkwMy4zMThtMTEuMDgzIDUuNjY2Yy0uMjQuNTQtLjk4LjczNS0xLjY1MS40MzZzLTEuMDItLjk3OS0uNzgtMS41MThjLjI0LS41NC45NzktLjczNSAxLjY1LS40MzZzMS4wMjEuOTc5Ljc4IDEuNTE4em00LjAyIDIuMzI3Yy43MDMuMjAyIDEuNDA0LS4wOTMgMS41NjYtLjY1OC4xNjItLjU2NC0uMjc2LTEuMTg2LS45OC0xLjM4Ny0uNzAyLS4yMDItMS40MDMuMDkzLTEuNTY1LjY1OC0uMTYyLjU2NC4yNzYgMS4xODYuOTggMS4zODd6TTcuMjE4IDkuNzM3Yy42Mi4zODguODcgMS4xMDYuNTU5IDEuNjA0cy0xLjA2Ni41ODgtMS42ODYuMi0uODctMS4xMDUtLjU2LTEuNjA0Yy4zMTItLjQ5OCAxLjA2Ny0uNTg4IDEuNjg3LS4yIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTUuNjMyIDQuNzQ2YTguODkgOC44OSAwIDAgMSA1LjI5IDcuOTM4YzEuODY3IDEuNDcgMy43MjMgMy41MjcgMi44NiA1LjQ2NS0uOTY4IDIuMTc0LTQuNDE1IDIuMDg1LTguMzM0Ljk4NUE3LjExMyA3LjExMyAwIDAgMSA1LjA2MyAxNC41MUMxLjYyMyAxMi4zMzQtLjc1IDkuODMyLjIxOCA3LjY1OGMuODYzLTEuOTM5IDMuNjM0LTEuOTM2IDUuOTc1LTEuNTMyYTguODkgOC44OSAwIDAgMSA5LjQzOS0xLjM4TTEuODYyIDguMzljLS40NyAxLjA1NiAyLjA1NiA0LjA1NCA4Ljk3MiA3LjEzMyA2LjkxNiAzLjA4IDEwLjgzNCAyLjk1IDExLjMwNCAxLjg5NC4zOS0uODc0LTEuMjEyLTIuNTU0LTMuMDQ2LTMuODU2LTEuNDI2LTEuMDItMy4zOC0yLjE0My01LjkyOS0zLjI3OC0uNjk0LS4zMDktLjk2NC0xLjEzMy0uNjczLTEuNzg4LjI5Mi0uNjU1LjkzMy0xLjA5MyAyLjI4Mi0xLjE1Ni42MzUtLjAwMi43MTgtLjE3OC43NDctLjMyOS4wMzYtLjIzMy0uMjg3LS40Ny0uNjItLjYxOC0yLjY0Ny0xLjE3OS01Ljg4OC0uNjg1LTguMTM0IDEuNjgtMi4xOTUtLjQ5MS00LjUxNC0uNTU2LTQuOTAzLjMxOG0xMS4wODMgNS42NjZjLS4yNC41NC0uOTguNzM1LTEuNjUxLjQzNnMtMS4wMi0uOTc5LS43OC0xLjUxOGMuMjQtLjU0Ljk3OS0uNzM1IDEuNjUtLjQzNnMxLjAyMS45NzkuNzggMS41MTh6bTQuMDIgMi4zMjdjLjcwMy4yMDIgMS40MDQtLjA5MyAxLjU2Ni0uNjU4LjE2Mi0uNTY0LS4yNzYtMS4xODYtLjk4LTEuMzg3LS43MDItLjIwMi0xLjQwMy4wOTMtMS41NjUuNjU4LS4xNjIuNTY0LjI3NiAxLjE4Ni45OCAxLjM4N3pNNy4yMTggOS43MzdjLjYyLjM4OC44NyAxLjEwNi41NTkgMS42MDRzLTEuMDY2LjU4OC0xLjY4Ni4yLS44Ny0xLjEwNS0uNTYtMS42MDRjLjMxMi0uNDk4IDEuMDY3LS41ODggMS42ODctLjIiLz48L3N2Zz4K\") center / contain no-repeat";

export type HoppscotchLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Hoppscotch, brand colour #09090B. */
export function HoppscotchLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Hoppscotch", style, ...props }: HoppscotchLogoProps) {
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

export default HoppscotchLogo;
