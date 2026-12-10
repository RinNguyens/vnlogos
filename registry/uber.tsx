// Uber logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTAgNy45N3Y0Ljk1OGMwIDEuODY3IDEuMzAyIDMuMTAxIDMgMy4xMDEuODI2IDAgMS41NjItLjMxNiAyLjA5NC0uODd2LjczNkg2LjI3VjcuOTdINS4wODJ2NC44ODhjMCAxLjI1Ny0uODUgMi4xMDYtMS45NDcgMi4xMDYtMS4xMSAwLTEuOTQ2LS44MjctMS45NDYtMi4xMDZWNy45NzFIMHptNy40NCAwdjcuOTI1aDEuMTN2LS43MjVjLjUyMS41MzIgMS4yNTcuODYgMi4wNi44NmEzLjAwNiAzLjAwNiAwIDAgMCAzLjAzNC0zLjAxIDMuMDEgMy4wMSAwIDAgMC0zLjAzMy0zLjAyNCAyLjg2IDIuODYgMCAwIDAtMi4wNDkuODYxVjcuOTcxSDcuNDM5em05Ljg2OSAyLjAzOGMtMS42ODcgMC0yLjk2NSAxLjM3LTIuOTY1IDMgMCAxLjcyIDEuMzM0IDMuMDEgMy4wNjYgMy4wMSAxLjA1MyAwIDEuOTEzLS40NjMgMi40OS0xLjIzM2wtLjgyNi0uNjExYy0uNDMuNTc3LS45OTYuODQ3LTEuNjY0Ljg0Ny0uOTczIDAtMS43NTMtLjctMS45MTItMS42NGg0LjY5N3YtLjM3M2MwLTEuNzItMS4yMjItMy0yLjg4Ni0zbTYuMjk1LjA2OGMtLjYzNCAwLTEuMDk4LjI5NC0xLjM4MS43NTh2LS43MTNoLTEuMTMxdjUuNzc0aDEuMTQyVjEyLjYxYzAtLjg5NC41NDQtMS40NyAxLjI5MS0xLjQ3SDI0di0xLjA2NWgtLjM5NnptLTYuMzE5LjkyOGMuODUgMCAxLjU2NC41ODggMS43NTYgMS40N0gxNS41MmMuMjAzLS44ODIuOTE2LTEuNDcgMS43NjUtMS40N20tNi43MzIuMDEyYzEuMDg2IDAgMS45OC44ODMgMS45OCAyLjAwNGExLjk5MyAxLjk5MyAwIDAgMS0xLjk4IDIuMDAxQTEuOTkgMS45OSAwIDAgMSA4LjU2IDEzLjAyYTEuOTkgMS45OSAwIDAgMSAxLjk5Mi0yLjAwNHoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTAgNy45N3Y0Ljk1OGMwIDEuODY3IDEuMzAyIDMuMTAxIDMgMy4xMDEuODI2IDAgMS41NjItLjMxNiAyLjA5NC0uODd2LjczNkg2LjI3VjcuOTdINS4wODJ2NC44ODhjMCAxLjI1Ny0uODUgMi4xMDYtMS45NDcgMi4xMDYtMS4xMSAwLTEuOTQ2LS44MjctMS45NDYtMi4xMDZWNy45NzFIMHptNy40NCAwdjcuOTI1aDEuMTN2LS43MjVjLjUyMS41MzIgMS4yNTcuODYgMi4wNi44NmEzLjAwNiAzLjAwNiAwIDAgMCAzLjAzNC0zLjAxIDMuMDEgMy4wMSAwIDAgMC0zLjAzMy0zLjAyNCAyLjg2IDIuODYgMCAwIDAtMi4wNDkuODYxVjcuOTcxSDcuNDM5em05Ljg2OSAyLjAzOGMtMS42ODcgMC0yLjk2NSAxLjM3LTIuOTY1IDMgMCAxLjcyIDEuMzM0IDMuMDEgMy4wNjYgMy4wMSAxLjA1MyAwIDEuOTEzLS40NjMgMi40OS0xLjIzM2wtLjgyNi0uNjExYy0uNDMuNTc3LS45OTYuODQ3LTEuNjY0Ljg0Ny0uOTczIDAtMS43NTMtLjctMS45MTItMS42NGg0LjY5N3YtLjM3M2MwLTEuNzItMS4yMjItMy0yLjg4Ni0zbTYuMjk1LjA2OGMtLjYzNCAwLTEuMDk4LjI5NC0xLjM4MS43NTh2LS43MTNoLTEuMTMxdjUuNzc0aDEuMTQyVjEyLjYxYzAtLjg5NC41NDQtMS40NyAxLjI5MS0xLjQ3SDI0di0xLjA2NWgtLjM5NnptLTYuMzE5LjkyOGMuODUgMCAxLjU2NC41ODggMS43NTYgMS40N0gxNS41MmMuMjAzLS44ODIuOTE2LTEuNDcgMS43NjUtMS40N20tNi43MzIuMDEyYzEuMDg2IDAgMS45OC44ODMgMS45OCAyLjAwNGExLjk5MyAxLjk5MyAwIDAgMS0xLjk4IDIuMDAxQTEuOTkgMS45OSAwIDAgMSA4LjU2IDEzLjAyYTEuOTkgMS45OSAwIDAgMSAxLjk5Mi0yLjAwNHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCA3Ljk3djQuOTU4YzAgMS44NjcgMS4zMDIgMy4xMDEgMyAzLjEwMS44MjYgMCAxLjU2Mi0uMzE2IDIuMDk0LS44N3YuNzM2SDYuMjdWNy45N0g1LjA4MnY0Ljg4OGMwIDEuMjU3LS44NSAyLjEwNi0xLjk0NyAyLjEwNi0xLjExIDAtMS45NDYtLjgyNy0xLjk0Ni0yLjEwNlY3Ljk3MUgwem03LjQ0IDB2Ny45MjVoMS4xM3YtLjcyNWMuNTIxLjUzMiAxLjI1Ny44NiAyLjA2Ljg2YTMuMDA2IDMuMDA2IDAgMCAwIDMuMDM0LTMuMDEgMy4wMSAzLjAxIDAgMCAwLTMuMDMzLTMuMDI0IDIuODYgMi44NiAwIDAgMC0yLjA0OS44NjFWNy45NzFINy40Mzl6bTkuODY5IDIuMDM4Yy0xLjY4NyAwLTIuOTY1IDEuMzctMi45NjUgMyAwIDEuNzIgMS4zMzQgMy4wMSAzLjA2NiAzLjAxIDEuMDUzIDAgMS45MTMtLjQ2MyAyLjQ5LTEuMjMzbC0uODI2LS42MTFjLS40My41NzctLjk5Ni44NDctMS42NjQuODQ3LS45NzMgMC0xLjc1My0uNy0xLjkxMi0xLjY0aDQuNjk3di0uMzczYzAtMS43Mi0xLjIyMi0zLTIuODg2LTNtNi4yOTUuMDY4Yy0uNjM0IDAtMS4wOTguMjk0LTEuMzgxLjc1OHYtLjcxM2gtMS4xMzF2NS43NzRoMS4xNDJWMTIuNjFjMC0uODk0LjU0NC0xLjQ3IDEuMjkxLTEuNDdIMjR2LTEuMDY1aC0uMzk2em0tNi4zMTkuOTI4Yy44NSAwIDEuNTY0LjU4OCAxLjc1NiAxLjQ3SDE1LjUyYy4yMDMtLjg4Mi45MTYtMS40NyAxLjc2NS0xLjQ3bS02LjczMi4wMTJjMS4wODYgMCAxLjk4Ljg4MyAxLjk4IDIuMDA0YTEuOTkzIDEuOTkzIDAgMCAxLTEuOTggMi4wMDFBMS45OSAxLjk5IDAgMCAxIDguNTYgMTMuMDJhMS45OSAxLjk5IDAgMCAxIDEuOTkyLTIuMDA0eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type UberLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Uber, brand colour #000000. */
export function UberLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Uber", style, ...props }: UberLogoProps) {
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

export default UberLogo;
