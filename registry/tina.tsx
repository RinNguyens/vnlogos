// Tina logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNlYzQ4MTUiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE0LjQ2IDEwLjY2MmMxLjE2Ni0uOTY1IDEuNjgzLTYuNjY2IDIuMTg4LTguNzE1LjUwNS0yLjA1IDIuNTkzLTEuOTQ2IDIuNTkzLTEuOTQ2cy0uNTQyLjk0NC0uMzIxIDEuNjQ4IDEuNzM2IDEuMzMzIDEuNzM2IDEuMzMzbC0uMzI3Ljg2MXMtLjY4Mi0uMDg3LTEuMDg4LjcyNS4yNjEgOC44NTMuMjYxIDguODUzLTIuNDQgNC44MTMtMi40NCA2Ljg0NS45NjIgMy43MzQuOTYyIDMuNzM0aC0xLjM1cy0xLjk4LTIuMzU2LTIuMzg2LTMuNTMzLS4yNDMtMi4zNTUtLjI0My0yLjM1NS0yLjE1Mi0uMTIyLTQuMDYxIDAtMy4xODEgMS43NjItMy40MSAyLjY4Yy0uMjMuOTE3LS4zMjUgMy4yMDgtLjMyNSAzLjIwOEg1LjE4MmMtLjY1LTIuMDA0LTEuMTY2LTIuNzIyLS44ODYtMy43MzQuNzc2LTIuODA0LjYyMy00LjM5NC40NDQtNS4xMDItLjE4LS43MDgtMS4zOTUtMS4zMjYtMS4zOTUtMS4zMjYuNTk1LTEuMjEzIDEuMjAzLTEuNzk2IDMuODE3LTEuODU3czYuMTMyLS4zNTQgNy4yOTgtMS4zMTltLTUuMTgzIDguMjA5cy4xMzYgMy43MDggMS4zOTIgNS4xMjlIOS40MTNjLTEuNDY0LTEuMy0xLjc0LTMuODUyLTEuNzQtMy44NTIuMDgxLS4zMjQuOTY1LTEuMDY5IDEuNjA0LTEuMjc3Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTQuNDYgMTAuNjYyYzEuMTY2LS45NjUgMS42ODMtNi42NjYgMi4xODgtOC43MTUuNTA1LTIuMDUgMi41OTMtMS45NDYgMi41OTMtMS45NDZzLS41NDIuOTQ0LS4zMjEgMS42NDggMS43MzYgMS4zMzMgMS43MzYgMS4zMzNsLS4zMjcuODYxcy0uNjgyLS4wODctMS4wODguNzI1LjI2MSA4Ljg1My4yNjEgOC44NTMtMi40NCA0LjgxMy0yLjQ0IDYuODQ1Ljk2MiAzLjczNC45NjIgMy43MzRoLTEuMzVzLTEuOTgtMi4zNTYtMi4zODYtMy41MzMtLjI0My0yLjM1NS0uMjQzLTIuMzU1LTIuMTUyLS4xMjItNC4wNjEgMC0zLjE4MSAxLjc2Mi0zLjQxIDIuNjhjLS4yMy45MTctLjMyNSAzLjIwOC0uMzI1IDMuMjA4SDUuMTgyYy0uNjUtMi4wMDQtMS4xNjYtMi43MjItLjg4Ni0zLjczNC43NzYtMi44MDQuNjIzLTQuMzk0LjQ0NC01LjEwMi0uMTgtLjcwOC0xLjM5NS0xLjMyNi0xLjM5NS0xLjMyNi41OTUtMS4yMTMgMS4yMDMtMS43OTYgMy44MTctMS44NTdzNi4xMzItLjM1NCA3LjI5OC0xLjMxOW0tNS4xODMgOC4yMDlzLjEzNiAzLjcwOCAxLjM5MiA1LjEyOUg5LjQxM2MtMS40NjQtMS4zLTEuNzQtMy44NTItMS43NC0zLjg1Mi4wODEtLjMyNC45NjUtMS4wNjkgMS42MDQtMS4yNzciLz48L3N2Zz4K\") center / contain no-repeat";

export type TinaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Tina, brand colour #EC4815. */
export function TinaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Tina", style, ...props }: TinaLogoProps) {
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

export default TinaLogo;
