// Helix logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMyODE3MzMiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyLjk3IDQuOTcgNC4zNyAwdjMuNTVjMCAuNDUuMjMuODYuNjIgMS4wOUw5LjI3IDcuMXptNS4zNCAzLjA4LTMuNyAyLjE0IDQuODYgMi44cS4xNi0uMjguMTctLjYyVjkuNTVjMC0uNDUtLjI0LS44Ny0uNjQtMS4xem0xLjMzIDEyLjRjMC0uNDUtLjI0LS44Ni0uNjMtMS4wOWwtNC4yNS0yLjQ1LTMuNyAyLjEzTDE5LjY0IDI0ek01LjcyIDE1Ljk2bDMuNy0yLjE0TDQuNTMgMTFhMS4zIDEuMyAwIDAgMC0uMTcuNjR2Mi44YzAgLjQ2LjI1Ljg4LjY0IDEuMXptLS4yOS0xLjI1YTEgMSAwIDAgMSAuMzQtLjM0bDEyLjQ2LTcuMmgtLjAxbC43OC0uNDVjLjQtLjIyLjY0LS42NC42NC0xLjF2LTIuOGMwLS40Ni0uMjQtLjg3LS42NC0xLjFsLS43Ni0uNDRhLjk0Ljk0IDAgMCAxIDAgMS42MWgtLjAxTDUgMTAuNTVhMS4zIDEuMyAwIDAgMC0uNjQgMS4xdjIuOGMwIC40Ni4yNC44OC42NCAxLjFsLjcyLjQyYS45NC45NCAwIDAgMS0uMy0xLjI1TTE4LjMgOC4wNmEuOTUuOTUgMCAwIDEtLjA3IDEuNTdMNSAxNy4yOWExLjMgMS4zIDAgMCAwLS42NCAxLjF2Mi44YzAgLjQ2LjI0Ljg3LjY0IDEuMWwuNzYuNDRhLjk1Ljk1IDAgMCAxIC4wMS0xLjYybDEyLjQ2LTcuMi0uMDEuMDEuNzgtLjQ1Yy40LS4yMy42NC0uNjQuNjQtMS4xdi0yLjhjMC0uNDYtLjI1LS44OC0uNjQtMS4xeiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyLjk3IDQuOTcgNC4zNyAwdjMuNTVjMCAuNDUuMjMuODYuNjIgMS4wOUw5LjI3IDcuMXptNS4zNCAzLjA4LTMuNyAyLjE0IDQuODYgMi44cS4xNi0uMjguMTctLjYyVjkuNTVjMC0uNDUtLjI0LS44Ny0uNjQtMS4xem0xLjMzIDEyLjRjMC0uNDUtLjI0LS44Ni0uNjMtMS4wOWwtNC4yNS0yLjQ1LTMuNyAyLjEzTDE5LjY0IDI0ek01LjcyIDE1Ljk2bDMuNy0yLjE0TDQuNTMgMTFhMS4zIDEuMyAwIDAgMC0uMTcuNjR2Mi44YzAgLjQ2LjI1Ljg4LjY0IDEuMXptLS4yOS0xLjI1YTEgMSAwIDAgMSAuMzQtLjM0bDEyLjQ2LTcuMmgtLjAxbC43OC0uNDVjLjQtLjIyLjY0LS42NC42NC0xLjF2LTIuOGMwLS40Ni0uMjQtLjg3LS42NC0xLjFsLS43Ni0uNDRhLjk0Ljk0IDAgMCAxIDAgMS42MWgtLjAxTDUgMTAuNTVhMS4zIDEuMyAwIDAgMC0uNjQgMS4xdjIuOGMwIC40Ni4yNC44OC42NCAxLjFsLjcyLjQyYS45NC45NCAwIDAgMS0uMy0xLjI1TTE4LjMgOC4wNmEuOTUuOTUgMCAwIDEtLjA3IDEuNTdMNSAxNy4yOWExLjMgMS4zIDAgMCAwLS42NCAxLjF2Mi44YzAgLjQ2LjI0Ljg3LjY0IDEuMWwuNzYuNDRhLjk1Ljk1IDAgMCAxIC4wMS0xLjYybDEyLjQ2LTcuMi0uMDEuMDEuNzgtLjQ1Yy40LS4yMy42NC0uNjQuNjQtMS4xdi0yLjhjMC0uNDYtLjI1LS44OC0uNjQtMS4xeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuOTcgNC45NyA0LjM3IDB2My41NWMwIC40NS4yMy44Ni42MiAxLjA5TDkuMjcgNy4xem01LjM0IDMuMDgtMy43IDIuMTQgNC44NiAyLjhxLjE2LS4yOC4xNy0uNjJWOS41NWMwLS40NS0uMjQtLjg3LS42NC0xLjF6bTEuMzMgMTIuNGMwLS40NS0uMjQtLjg2LS42My0xLjA5bC00LjI1LTIuNDUtMy43IDIuMTNMMTkuNjQgMjR6TTUuNzIgMTUuOTZsMy43LTIuMTRMNC41MyAxMWExLjMgMS4zIDAgMCAwLS4xNy42NHYyLjhjMCAuNDYuMjUuODguNjQgMS4xem0tLjI5LTEuMjVhMSAxIDAgMCAxIC4zNC0uMzRsMTIuNDYtNy4yaC0uMDFsLjc4LS40NWMuNC0uMjIuNjQtLjY0LjY0LTEuMXYtMi44YzAtLjQ2LS4yNC0uODctLjY0LTEuMWwtLjc2LS40NGEuOTQuOTQgMCAwIDEgMCAxLjYxaC0uMDFMNSAxMC41NWExLjMgMS4zIDAgMCAwLS42NCAxLjF2Mi44YzAgLjQ2LjI0Ljg4LjY0IDEuMWwuNzIuNDJhLjk0Ljk0IDAgMCAxLS4zLTEuMjVNMTguMyA4LjA2YS45NS45NSAwIDAgMS0uMDcgMS41N0w1IDE3LjI5YTEuMyAxLjMgMCAwIDAtLjY0IDEuMXYyLjhjMCAuNDYuMjQuODcuNjQgMS4xbC43Ni40NGEuOTUuOTUgMCAwIDEgLjAxLTEuNjJsMTIuNDYtNy4yLS4wMS4wMS43OC0uNDVjLjQtLjIzLjY0LS42NC42NC0xLjF2LTIuOGMwLS40Ni0uMjUtLjg4LS42NC0xLjF6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type HelixLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Helix, brand colour #281733. */
export function HelixLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Helix", style, ...props }: HelixLogoProps) {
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

export default HelixLogo;
