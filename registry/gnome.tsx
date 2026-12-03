// GNOME logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMxNSI+PHRpdGxlPkdOT01FPC90aXRsZT48cGF0aCBkPSJNMjEwLjY1OCAxMzYuNzIzYzEwLjYxMyA2My4wNjQtMTUwLjQwMiA4Ni4wOTItODkuNzczIDEzMi4yNTMgMTkuMDQ2IDE0LjUgMzguNDkzIDMuMzkyIDM1LjU0Ny0xOS4xMDEtMi40NTgtMTguNzY2IDY1Ljk1Ny0zMC4xMyA2MC41OTgtMS43Ny03LjAxNiAzNy4xOTEtNDQuNTE5IDY2LjU1LTc3LjAzMyA2Ni41NS02Ni4wOTIgMC0xMjkuNDMyLTc2Ljg1Ny0xMTcuMDUyLTEzMi4yNTYgMTguMjktODEuOTA3IDE3OC45MDMtOTguMDIzIDE4Ny43MTMtNDUuNjc2bS0xODAuMi03LjgwNGMtMTMuOTQ0IDYuMTM2LTQ1LjYxNy0zMy40MjYtMjEuOTE1LTQ5LjgwMyAyMy43MTItMTYuMzc0IDM1Ljg2IDQzLjY2NSAyMS45MTYgNDkuODAzTTY5Ljc1IDk3LjQ5M2MtMTYuNTg2IDMuMzktNDEuNy00Ny4wNDMtMTIuMDkzLTU5LjI2MUM4Ny4yNiAyNi4wMTYgODYuMzUgOTQuMTA5IDY5Ljc1IDk3LjQ5M00yMjkuMDEgMGM2NS40NiAwLTQuMDk1IDkzLjIzNC00MC45MTQgOTMuMjM0QzE1MS4yNyA5My4yMzQgMTYzLjU1IDAgMjI5LjAwOCAwTTEyMC4zMTUgODEuNjhjLTE5LjYxNS0xLjE5Ni0zMi41Ny02NS4yNiA0LjI2OC03MC4wNDIgMzYuODUtNC43ODEgMTUuMzM5IDcxLjI0LTQuMjY4IDcwLjA0MyIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMxNSI+PHRpdGxlPkdOT01FPC90aXRsZT48cGF0aCBkPSJNMjEwLjY1OCAxMzYuNzIzYzEwLjYxMyA2My4wNjQtMTUwLjQwMiA4Ni4wOTItODkuNzczIDEzMi4yNTMgMTkuMDQ2IDE0LjUgMzguNDkzIDMuMzkyIDM1LjU0Ny0xOS4xMDEtMi40NTgtMTguNzY2IDY1Ljk1Ny0zMC4xMyA2MC41OTgtMS43Ny03LjAxNiAzNy4xOTEtNDQuNTE5IDY2LjU1LTc3LjAzMyA2Ni41NS02Ni4wOTIgMC0xMjkuNDMyLTc2Ljg1Ny0xMTcuMDUyLTEzMi4yNTYgMTguMjktODEuOTA3IDE3OC45MDMtOTguMDIzIDE4Ny43MTMtNDUuNjc2bS0xODAuMi03LjgwNGMtMTMuOTQ0IDYuMTM2LTQ1LjYxNy0zMy40MjYtMjEuOTE1LTQ5LjgwMyAyMy43MTItMTYuMzc0IDM1Ljg2IDQzLjY2NSAyMS45MTYgNDkuODAzTTY5Ljc1IDk3LjQ5M2MtMTYuNTg2IDMuMzktNDEuNy00Ny4wNDMtMTIuMDkzLTU5LjI2MUM4Ny4yNiAyNi4wMTYgODYuMzUgOTQuMTA5IDY5Ljc1IDk3LjQ5M00yMjkuMDEgMGM2NS40NiAwLTQuMDk1IDkzLjIzNC00MC45MTQgOTMuMjM0QzE1MS4yNyA5My4yMzQgMTYzLjU1IDAgMjI5LjAwOCAwTTEyMC4zMTUgODEuNjhjLTE5LjYxNS0xLjE5Ni0zMi41Ny02NS4yNiA0LjI2OC03MC4wNDIgMzYuODUtNC43ODEgMTUuMzM5IDcxLjI0LTQuMjY4IDcwLjA0MyIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTkuNzAzIDBjLTQuOTkgMC01LjkyNyA3LjExMS0zLjEyIDcuMTExIDIuODEgMCA4LjExMy03LjExMSAzLjEyLTcuMTExTTExLjk5Ljg3MnEtLjExOS0uMDAxLS4yNS4wMTZjLTIuODExLjM2NC0xLjgyIDUuMjUtLjMyNCA1LjM0IDEuNDQ5LjA5IDMuMDMyLTUuMzQ3LjU3NC01LjM1Nk03LjEyMyAyLjgwM2ExLjQgMS40IDAgMCAwLS40ODguMTE0Yy0yLjI1OS45MzMtLjM0NCA0Ljc3Ni45MjEgNC41MTkgMS4xNjgtLjI0IDEuMzE5LTQuNjcxLS40MzMtNC42MzJabS0zLjYgMy4wMTZhMS4wNSAxLjA1IDAgMCAwLS42MzQuMjE1Yy0xLjgwNyAxLjI0OC42MDcgNC4yNjkgMS42NzEgMy43OTkuOTMtLjQxLjMzOC0zLjk2Ny0xLjAzNy00LjAxNG0xMC4wMzIgMi4zMDljLTMuODM1LjAzMy04LjcxNiAxLjk3OC05LjU2NyA1Ljc4NEMzLjA0NCAxOC4xNCA3Ljg3NSAyNCAxMi45MTUgMjRjMi40OCAwIDUuMzQtMi4yNCA1Ljg3NS01LjA3Ny40MDktMi4xNjMtNC44MS0xLjI5NS00LjYyMy4xMzcuMjI1IDEuNzE1LTEuMjU4IDIuNTYxLTIuNzExIDEuNDU0LTQuNjIzLTMuNTIgNy42NTgtNS4yNzYgNi44NDctMTAuMDg2LS4yNjMtMS41Ni0yLjI5LTIuMzIyLTQuNzQ4LTIuMzAxWiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type GnomeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** GNOME, brand colour #4A86CF. */
export function GnomeLogo({ size = 48, variant = "icon", color = "currentColor", alt = "GNOME", style, ...props }: GnomeLogoProps) {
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

export default GnomeLogo;
