// Fauna logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5MCI+PHRpdGxlPmZhdW5hPC90aXRsZT48cGF0aCBmaWxsPSIjM2ExYWI2IiBkPSJNMTk4Ljg4MyA2MC44NTJjLTE3LjU4MSA1Ljk5LTI2LjA0NyAxNi43MzUtMzEuODE0IDMzLjQ2OS0xLjQ4OCA0LjQ2OS01LjIwOSA5LjQxMy05LjM5NSAxMi43NDFsMTQuNDE5IDE1Ljc4NC00NS43NjgtMzIuNzA4TDAgMHM5LjExNiA2MC40NzIgMTIuMjc5IDgyLjcyMWMyLjIzMyAxNS42ODggNi4wNDcgMjIuNzI0IDE4LjE0IDI5Ljg1Nmw0LjgzNyAyLjY2MiAyMC44MzcgMTEuMjItMTIuMzcyLTYuNTYgNTcuMTE2IDMxLjg1MS0uMzcyLjg1Ny02MS40ODgtMjkuMDk1YzMuMjU2IDExLjQxIDkuNTggMzMuMzczIDEyLjI3OSA0My4wNzIgMi44ODMgMTAuNDU4IDYuMTQgMTQuMjYxIDE2LjA5MyAxNy45NzFsMTguMzI2IDYuODQ1IDExLjM0OC00LjU2NC0xNC40MTggOS43OTQtNzIuMDkzIDkzLjQ2NGM0Ny45MDYtNDUuNDQ4IDg4LjQ2NC02MS42MTIgMTE4LjEzOS03NC44MjkgMzcuODYtMTYuNzM0IDYwLjY1LTI3LjQ3OCA3NS41MzQtNjYuMDgyIDEwLjYwNS0yNy4wOTggMTguODgzLTYxLjgwMiAyOS4zOTctNzUuMjFMMjU2IDQ0LjY5cy00Ni40MiAxMi41NS01Ny4xMTcgMTYuMTYzIi8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5MCI+PHRpdGxlPmZhdW5hPC90aXRsZT48cGF0aCBmaWxsPSIjNjc0N2U1IiBkPSJNMTk4Ljg4MyA2MC44NTJjLTE3LjU4MSA1Ljk5LTI2LjA0NyAxNi43MzUtMzEuODE0IDMzLjQ2OS0xLjQ4OCA0LjQ2OS01LjIwOSA5LjQxMy05LjM5NSAxMi43NDFsMTQuNDE5IDE1Ljc4NC00NS43NjgtMzIuNzA4TDAgMHM5LjExNiA2MC40NzIgMTIuMjc5IDgyLjcyMWMyLjIzMyAxNS42ODggNi4wNDcgMjIuNzI0IDE4LjE0IDI5Ljg1Nmw0LjgzNyAyLjY2MiAyMC44MzcgMTEuMjItMTIuMzcyLTYuNTYgNTcuMTE2IDMxLjg1MS0uMzcyLjg1Ny02MS40ODgtMjkuMDk1YzMuMjU2IDExLjQxIDkuNTggMzMuMzczIDEyLjI3OSA0My4wNzIgMi44ODMgMTAuNDU4IDYuMTQgMTQuMjYxIDE2LjA5MyAxNy45NzFsMTguMzI2IDYuODQ1IDExLjM0OC00LjU2NC0xNC40MTggOS43OTQtNzIuMDkzIDkzLjQ2NGM0Ny45MDYtNDUuNDQ4IDg4LjQ2NC02MS42MTIgMTE4LjEzOS03NC44MjkgMzcuODYtMTYuNzM0IDYwLjY1LTI3LjQ3OCA3NS41MzQtNjYuMDgyIDEwLjYwNS0yNy4wOTggMTguODgzLTYxLjgwMiAyOS4zOTctNzUuMjFMMjU2IDQ0LjY5cy00Ni40MiAxMi41NS01Ny4xMTcgMTYuMTYzIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTcuODY0IDUuMDM0Yy0xLjQ1NC40OTYtMi4xNTUgMS4zODUtMi42MzIgMi43Ny0uMTIzLjM2OS0uNDMuNzc4LS43NzcgMS4wNTNsMS4xOTMgMS4zMDYtMy43ODctMi43MDZMMS40MTEgMHMuNzU0IDUuMDAzIDEuMDE1IDYuODQ0Yy4xODUgMS4yOTguNSAxLjg4IDEuNSAyLjQ3bC40MDEuMjIgMS43MjQuOTI4LTEuMDI0LS41NDMgNC43MjYgMi42MzYtLjAzMS4wNy01LjA4Ny0yLjQwN2MuMjcuOTQ0Ljc5MyAyLjc2MSAxLjAxNiAzLjU2NC4yMzguODY1LjUwOCAxLjE4IDEuMzMxIDEuNDg3bDEuNTE2LjU2Ni45NC0uMzc4LTEuMTk0LjgxTDIuMjggMjRjMy45NjMtMy43NiA3LjMxOS01LjA5NyA5Ljc3NC02LjE5IDMuMTMyLTEuMzg1IDUuMDE4LTIuMjc0IDYuMjQ5LTUuNDY4Ljg3Ny0yLjI0MiAxLjU2Mi01LjExMyAyLjQzMi02LjIyMmwxLjg1NS0yLjQyM3MtMy44NCAxLjAzOS00LjcyNiAxLjMzNyIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type FaunaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Fauna, brand colour #3A1AB6. */
export function FaunaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Fauna", style, ...props }: FaunaLogoProps) {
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

export default FaunaLogo;
