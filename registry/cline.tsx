// Cline logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2OCI+PHRpdGxlPkNsaW5lPC90aXRsZT48cGF0aCBmaWxsPSIjMTgxODFiIiBkPSJtMjU0LjgyIDE1MS4yOC0xNi4wOS0zMi4zMXYtMTguNmMwLTMwLjg1LTI0Ljc1LTU1LjgzLTU1LjI4LTU1LjgzaC0yNy41YTMxIDMxIDAgMCAwIDMuMDgtMTMuNTNDMTU5LjAzIDEzLjg3IDE0NS4yMyAwIDEyOC4yIDBTOTcuMzcgMTMuODcgOTcuMzcgMzFjMCA0Ljg2IDEuMSA5LjQ1IDMuMDggMTMuNTRoLTI3LjVjLTMwLjUyIDAtNTUuMjggMjQuOTgtNTUuMjggNTUuODJ2MTguNkwxLjI0IDE1MS4yYTExLjQgMTEuNCAwIDAgMCAwIDEwLjM0bDE2LjQzIDMxLjg2VjIxMmMwIDMwLjg1IDI0Ljc1IDU1LjgyIDU1LjI4IDU1LjgyaDExMC41YzMwLjUzIDAgNTUuMjktMjQuOTggNTUuMjktNTUuODF2LTE4LjZsMTYuMDYtMzEuOThhMTEuNCAxMS40IDAgMCAwIC4wMi0xMC4xNU0xMTEuMzggMTc3LjZjMCAxNC4wMS0xMS4zIDI1LjM3LTI1LjIzIDI1LjM3cy0yNS4yMy0xMS4zNi0yNS4yMy0yNS4zN3YtNDUuMWMwLTE0LjAxIDExLjMtMjUuMzggMjUuMjMtMjUuMzhzMjUuMjMgMTEuMzYgMjUuMjMgMjUuMzh6bTgxLjMgMGMwIDE0LjAxLTExLjMgMjUuMzctMjUuMjQgMjUuMzdzLTI1LjIzLTExLjM2LTI1LjIzLTI1LjM3di00NS4xYzAtMTQuMDEgMTEuMy0yNS4zOCAyNS4yMy0yNS4zOHMyNS4yMyAxMS4zNiAyNS4yMyAyNS4zOHoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2OCI+PHRpdGxlPkNsaW5lPC90aXRsZT48cGF0aCBmaWxsPSIjZmZmIiBkPSJtMjU0LjgyIDE1MS4yOC0xNi4wOS0zMi4zMXYtMTguNmMwLTMwLjg1LTI0Ljc1LTU1LjgzLTU1LjI4LTU1LjgzaC0yNy41YTMxIDMxIDAgMCAwIDMuMDgtMTMuNTNDMTU5LjAzIDEzLjg3IDE0NS4yMyAwIDEyOC4yIDBTOTcuMzcgMTMuODcgOTcuMzcgMzFjMCA0Ljg2IDEuMSA5LjQ1IDMuMDggMTMuNTRoLTI3LjVjLTMwLjUyIDAtNTUuMjggMjQuOTgtNTUuMjggNTUuODJ2MTguNkwxLjI0IDE1MS4yYTExLjQgMTEuNCAwIDAgMCAwIDEwLjM0bDE2LjQzIDMxLjg2VjIxMmMwIDMwLjg1IDI0Ljc1IDU1LjgyIDU1LjI4IDU1LjgyaDExMC41YzMwLjUzIDAgNTUuMjktMjQuOTggNTUuMjktNTUuODF2LTE4LjZsMTYuMDYtMzEuOThhMTEuNCAxMS40IDAgMCAwIC4wMi0xMC4xNU0xMTEuMzggMTc3LjZjMCAxNC4wMS0xMS4zIDI1LjM3LTI1LjIzIDI1LjM3cy0yNS4yMy0xMS4zNi0yNS4yMy0yNS4zN3YtNDUuMWMwLTE0LjAxIDExLjMtMjUuMzggMjUuMjMtMjUuMzhzMjUuMjMgMTEuMzYgMjUuMjMgMjUuMzh6bTgxLjMgMGMwIDE0LjAxLTExLjMgMjUuMzctMjUuMjQgMjUuMzdzLTI1LjIzLTExLjM2LTI1LjIzLTI1LjM3di00NS4xYzAtMTQuMDEgMTEuMy0yNS4zOCAyNS4yMy0yNS4zOHMyNS4yMyAxMS4zNiAyNS4yMyAyNS4zOHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMjMuMzcgMTMuNTYtMS40NS0yLjlWOWMwLTIuNzYtMi4yMi01LTQuOTUtNUgxNC41cS4yOC0uNTYuMjgtMS4yMUEyLjc3IDIuNzcgMCAwIDAgMTIuMDIgMGEyLjc3IDIuNzcgMCAwIDAtMi43NiAyLjc4cTAgLjY2LjI3IDEuMjFINy4wN0E1IDUgMCAwIDAgMi4xIDl2MS42N0wuNjQgMTMuNTVjLS4xNS4yOS0uMTUuNjMgMCAuOTNsMS40NyAyLjg1VjE5YzAgMi43NiAyLjIyIDUgNC45NiA1aDkuOWE1IDUgMCAwIDAgNC45NS01di0xLjY3bDEuNDQtMi44NnEuMjItLjQ3IDAtLjkybS0xMi44NSAyLjM2YTIuMjcgMi4yNyAwIDAgMS0yLjI2IDIuMjggMi4yNyAyLjI3IDAgMCAxLTIuMjYtMi4yOHYtNC4wNEEyLjI3IDIuMjcgMCAwIDEgOC4yNSA5LjZhMi4yNyAyLjI3IDAgMCAxIDIuMjYgMi4yN3ptNy4yOSAwYTIuMjcgMi4yNyAwIDAgMS0yLjI2IDIuMjggMi4yNyAyLjI3IDAgMCAxLTIuMjctMi4yOHYtNC4wNGEyLjI3IDIuMjcgMCAwIDEgMi4yNy0yLjI3IDIuMjcgMi4yNyAwIDAgMSAyLjI2IDIuMjd6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type ClineLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Cline, brand colour #18181B. */
export function ClineLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Cline", style, ...props }: ClineLogoProps) {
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

export default ClineLogo;
