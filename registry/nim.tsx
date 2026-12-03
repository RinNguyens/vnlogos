// Nim logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNhYTk0MDAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyLjA5NSAzLjJzLS45Mi43NzgtMS44NTcgMS41NWMtLjk2NC0uMDMyLTIuODU2LjE5OS0zLjg4LjU5OEM1LjQxMiA0LjcwOCA0LjU4MiA0IDQuNTgyIDRzLS43MDkgMS4zMDUtMS4xNTQgMi4wN2MtLjY2Mi4zNzctMS4zMjUuOC0xLjkxNyAxLjM2QTgyIDgyIDAgMCAxIDAgNi43N2MuOTExIDEuOTY3IDEuNTI0IDMuOTM2IDMuMTkgNS4xMiAyLjY1NC00LjQ4MyAxNC45ODMtNC4wNyAxNy42OTEtLjAyNSAxLjc1LS45NzcgMi40My0zLjA3OCAzLjExOS01LjAxOC0uMDc1LjAyNi0xLjAxMi4zNjItMS42MTkuNjEtLjM2My0uNDIzLTEuMjE3LTEuMDcyLTEuNzAyLTEuMzg1YTk2IDk2IDAgMCAwLTEuMTMxLTIuMTIycy0uNzk0LjYzMi0xLjcxNSAxLjMyMmMtMS4yNDMtLjI0Ni0yLjc0Ny0uNTQ0LTQuMDEyLS40N0E1MyA1MyAwIDAgMSAxMi4wOTUgMy4yTS45NDIgMTAuOTVsMi4xODkgNS42N2MzLjgwMSA1LjM2NyAxMy41MDggNS43NCAxNy43NC4xMDUgMS4wMDEtMi40MTUgMi4zNTItNS44MDggMi4zNTItNS44MDgtMS4wODYgMS43Mi0yLjg1MiAyLjkwOS0zLjk0IDMuNTQ5LS43NzQuNDUzLTIuNTU4LjcyNy0yLjU1OC43MjdsLTQuNjg0LTIuNTk3LTQuNzEgMi41NDVzLTEuNzYxLS4zMDMtMi41NTgtLjcwMWMtMS42MDgtLjkyLTIuNjktMi4wMDQtMy44My0zLjQ5eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmU5NTMiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyLjA5NSAzLjJzLS45Mi43NzgtMS44NTcgMS41NWMtLjk2NC0uMDMyLTIuODU2LjE5OS0zLjg4LjU5OEM1LjQxMiA0LjcwOCA0LjU4MiA0IDQuNTgyIDRzLS43MDkgMS4zMDUtMS4xNTQgMi4wN2MtLjY2Mi4zNzctMS4zMjUuOC0xLjkxNyAxLjM2QTgyIDgyIDAgMCAxIDAgNi43N2MuOTExIDEuOTY3IDEuNTI0IDMuOTM2IDMuMTkgNS4xMiAyLjY1NC00LjQ4MyAxNC45ODMtNC4wNyAxNy42OTEtLjAyNSAxLjc1LS45NzcgMi40My0zLjA3OCAzLjExOS01LjAxOC0uMDc1LjAyNi0xLjAxMi4zNjItMS42MTkuNjEtLjM2My0uNDIzLTEuMjE3LTEuMDcyLTEuNzAyLTEuMzg1YTk2IDk2IDAgMCAwLTEuMTMxLTIuMTIycy0uNzk0LjYzMi0xLjcxNSAxLjMyMmMtMS4yNDMtLjI0Ni0yLjc0Ny0uNTQ0LTQuMDEyLS40N0E1MyA1MyAwIDAgMSAxMi4wOTUgMy4yTS45NDIgMTAuOTVsMi4xODkgNS42N2MzLjgwMSA1LjM2NyAxMy41MDggNS43NCAxNy43NC4xMDUgMS4wMDEtMi40MTUgMi4zNTItNS44MDggMi4zNTItNS44MDgtMS4wODYgMS43Mi0yLjg1MiAyLjkwOS0zLjk0IDMuNTQ5LS43NzQuNDUzLTIuNTU4LjcyNy0yLjU1OC43MjdsLTQuNjg0LTIuNTk3LTQuNzEgMi41NDVzLTEuNzYxLS4zMDMtMi41NTgtLjcwMWMtMS42MDgtLjkyLTIuNjktMi4wMDQtMy44My0zLjQ5eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuMDk1IDMuMnMtLjkyLjc3OC0xLjg1NyAxLjU1Yy0uOTY0LS4wMzItMi44NTYuMTk5LTMuODguNTk4QzUuNDEyIDQuNzA4IDQuNTgyIDQgNC41ODIgNHMtLjcwOSAxLjMwNS0xLjE1NCAyLjA3Yy0uNjYyLjM3Ny0xLjMyNS44LTEuOTE3IDEuMzZBODIgODIgMCAwIDEgMCA2Ljc3Yy45MTEgMS45NjcgMS41MjQgMy45MzYgMy4xOSA1LjEyIDIuNjU0LTQuNDgzIDE0Ljk4My00LjA3IDE3LjY5MS0uMDI1IDEuNzUtLjk3NyAyLjQzLTMuMDc4IDMuMTE5LTUuMDE4LS4wNzUuMDI2LTEuMDEyLjM2Mi0xLjYxOS42MS0uMzYzLS40MjMtMS4yMTctMS4wNzItMS43MDItMS4zODVhOTYgOTYgMCAwIDAtMS4xMzEtMi4xMjJzLS43OTQuNjMyLTEuNzE1IDEuMzIyYy0xLjI0My0uMjQ2LTIuNzQ3LS41NDQtNC4wMTItLjQ3QTUzIDUzIDAgMCAxIDEyLjA5NSAzLjJNLjk0MiAxMC45NWwyLjE4OSA1LjY3YzMuODAxIDUuMzY3IDEzLjUwOCA1Ljc0IDE3Ljc0LjEwNSAxLjAwMS0yLjQxNSAyLjM1Mi01LjgwOCAyLjM1Mi01LjgwOC0xLjA4NiAxLjcyLTIuODUyIDIuOTA5LTMuOTQgMy41NDktLjc3NC40NTMtMi41NTguNzI3LTIuNTU4LjcyN2wtNC42ODQtMi41OTctNC43MSAyLjU0NXMtMS43NjEtLjMwMy0yLjU1OC0uNzAxYy0xLjYwOC0uOTItMi42OS0yLjAwNC0zLjgzLTMuNDl6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type NimLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Nim, brand colour #FFE953. */
export function NimLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Nim", style, ...props }: NimLogoProps) {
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

export default NimLogo;
