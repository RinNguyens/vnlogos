// Nim logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNhYTk0MDAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTEyLjEgMy4yLTEuODYgMS41NWMtLjk3LS4wMy0yLjg2LjItMy44OC42QzUuNCA0LjcgNC41OCA0IDQuNTggNHMtLjcgMS4zLTEuMTUgMi4wN2MtLjY2LjM4LTEuMzMuOC0xLjkyIDEuMzZMMCA2Ljc3Yy45MSAxLjk3IDEuNTIgMy45NCAzLjE5IDUuMTIgMi42NS00LjQ4IDE0Ljk4LTQuMDcgMTcuNy0uMDIgMS43NC0uOTggMi40Mi0zLjA4IDMuMTEtNS4wMi0uMDcuMDItMS4wMS4zNi0xLjYyLjZhMTAgMTAgMCAwIDAtMS43LTEuMzhsLTEuMTMtMi4xMnMtLjguNjMtMS43MiAxLjMyYy0xLjI0LS4yNC0yLjc0LS41NC00LS40N2E1MyA1MyAwIDAgMS0xLjczLTEuNk0uOTQgMTAuOTVsMi4yIDUuNjdjMy44IDUuMzcgMTMuNSA1Ljc0IDE3LjczLjEgMS0yLjQxIDIuMzUtNS44IDIuMzUtNS44YTEyIDEyIDAgMCAxLTMuOTQgMy41NWMtLjc3LjQ1LTIuNTYuNzItMi41Ni43MmwtNC42OC0yLjYtNC43IDIuNTVzLTEuNzctLjMtMi41Ny0uN2MtMS42LS45Mi0yLjY5LTItMy44My0zLjQ5Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmU5NTMiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTEyLjEgMy4yLTEuODYgMS41NWMtLjk3LS4wMy0yLjg2LjItMy44OC42QzUuNCA0LjcgNC41OCA0IDQuNTggNHMtLjcgMS4zLTEuMTUgMi4wN2MtLjY2LjM4LTEuMzMuOC0xLjkyIDEuMzZMMCA2Ljc3Yy45MSAxLjk3IDEuNTIgMy45NCAzLjE5IDUuMTIgMi42NS00LjQ4IDE0Ljk4LTQuMDcgMTcuNy0uMDIgMS43NC0uOTggMi40Mi0zLjA4IDMuMTEtNS4wMi0uMDcuMDItMS4wMS4zNi0xLjYyLjZhMTAgMTAgMCAwIDAtMS43LTEuMzhsLTEuMTMtMi4xMnMtLjguNjMtMS43MiAxLjMyYy0xLjI0LS4yNC0yLjc0LS41NC00LS40N2E1MyA1MyAwIDAgMS0xLjczLTEuNk0uOTQgMTAuOTVsMi4yIDUuNjdjMy44IDUuMzcgMTMuNSA1Ljc0IDE3LjczLjEgMS0yLjQxIDIuMzUtNS44IDIuMzUtNS44YTEyIDEyIDAgMCAxLTMuOTQgMy41NWMtLjc3LjQ1LTIuNTYuNzItMi41Ni43MmwtNC42OC0yLjYtNC43IDIuNTVzLTEuNzctLjMtMi41Ny0uN2MtMS42LS45Mi0yLjY5LTItMy44My0zLjQ5Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMTIuMSAzLjItMS44NiAxLjU1Yy0uOTctLjAzLTIuODYuMi0zLjg4LjZDNS40IDQuNyA0LjU4IDQgNC41OCA0cy0uNyAxLjMtMS4xNSAyLjA3Yy0uNjYuMzgtMS4zMy44LTEuOTIgMS4zNkwwIDYuNzdjLjkxIDEuOTcgMS41MiAzLjk0IDMuMTkgNS4xMiAyLjY1LTQuNDggMTQuOTgtNC4wNyAxNy43LS4wMiAxLjc0LS45OCAyLjQyLTMuMDggMy4xMS01LjAyLS4wNy4wMi0xLjAxLjM2LTEuNjIuNmExMCAxMCAwIDAgMC0xLjctMS4zOGwtMS4xMy0yLjEycy0uOC42My0xLjcyIDEuMzJjLTEuMjQtLjI0LTIuNzQtLjU0LTQtLjQ3YTUzIDUzIDAgMCAxLTEuNzMtMS42TS45NCAxMC45NWwyLjIgNS42N2MzLjggNS4zNyAxMy41IDUuNzQgMTcuNzMuMSAxLTIuNDEgMi4zNS01LjggMi4zNS01LjhhMTIgMTIgMCAwIDEtMy45NCAzLjU1Yy0uNzcuNDUtMi41Ni43Mi0yLjU2LjcybC00LjY4LTIuNi00LjcgMi41NXMtMS43Ny0uMy0yLjU3LS43Yy0xLjYtLjkyLTIuNjktMi0zLjgzLTMuNDkiLz48L3N2Zz4K\") center / contain no-repeat";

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
