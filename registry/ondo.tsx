// Ondo logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCA0ODAgNDgwIj48cGF0aCBmaWxsPSIjMDAwIiBkPSJNMjU3IDQ4MC42aC0xN2EyNDAgMjQwIDAgMSAxIDIzNy41LTIwNWgtMzMuNnEzLTE3IDMtMzVBMjA2LjggMjA2LjggMCAxIDAgMjQwIDQ0Ny40aDEyM2EyMzkgMjM5IDAgMCAxLTEwNiAzMy4yIi8+PHBhdGggZmlsbD0iIzAwMCIgZD0iTTQwOSA0MTEuOUgyNDBhMTcxLjMgMTcxLjMgMCAxIDEgMTY3LjctMTM2LjNoLTM0YTEzOC4zIDEzOC4zIDAgMCAwLTEzMy43LTE3MyAxMzggMTM4IDAgMCAwIDAgMjc2aDE5N3EtMTIuNSAxOC0yOCAzMy4zIi8+PHBhdGggZmlsbD0iIzAwMCIgZD0iTTQ1Ny43IDM0My4xSDI0MGExMDIuNSAxMDIuNSAwIDEgMSA5Ni40LTY3LjVoLTM2LjVBNjkuMyA2OS4zIDAgMSAwIDI0MCAzMTBoMjMwLjVhMjM5IDIzOSAwIDAgMS0xMi44IDMzLjEiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCA0ODAgNDgwIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMjU3LjAyIDQ4MC42SDI0MGMtMTMyLjU1IDAtMjQwLTEwNy40Ni0yNDAtMjQwQzAgMTA4LjAzIDEwNy40NS42IDI0MCAuNnMyNDAgMTA3LjQ0IDI0MCAyNDBxLS4wMSAxNy44LTIuNTMgMzQuOTVoLTMzLjZhMjA4IDIwOCAwIDAgMCAyLjk0LTM0Ljk2YzAtMTE0LjIyLTkyLjU5LTIwNi44MS0yMDYuODEtMjA2LjgxUzMzLjE5IDEyNi4zOCAzMy4xOSAyNDAuNTkgMTI1Ljc4IDQ0Ny40MSAyNDAgNDQ3LjQxaDEyM2EyMzkgMjM5IDAgMCAxLTEwNS45OCAzMy4xOCIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik00MDguOTggNDExLjg1SDI0MGMtOTQuNTggMC0xNzEuMjYtNzYuNjgtMTcxLjI2LTE3MS4yNlMxNDUuNDIgNjkuMzMgMjQwIDY5LjMzczE3MS4yNiA3Ni42OCAxNzEuMjYgMTcxLjI2YzAgMTEuOTctMS4yMyAyMy42Ny0zLjU4IDM0Ljk2aC0zNC4wN2ExMzggMTM4IDAgMCAwIDQuNDYtMzQuOTZjMC03Ni4yNS02MS44MS0xMzguMDctMTM4LjA3LTEzOC4wN3MtMTM4LjA3IDYxLjgyLTEzOC4wNyAxMzguMDdjMCA3Ni4yNiA2MS44MSAxMzguMDggMTM4LjA3IDEzOC4wOGgxOTcuMDVjLTguMzUgMTEuOS0xNy43NSAyMy0yOC4wNyAzMy4xOCIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik00NTcuNzIgMzQzLjExSDI0MGMtNTYuNjIgMC0xMDIuNTItNDUuOS0xMDIuNTItMTAyLjUyUzE4My4zOCAxMzguMDcgMjQwIDEzOC4wN3MxMDIuNTIgNDUuOSAxMDIuNTIgMTAyLjUyYTEwMiAxMDIgMCAwIDEtNi4xMiAzNC45NmgtMzYuNTFBNjkuMzMgNjkuMzMgMCAxIDAgMjQwIDMwOS45MmgyMzAuNDVhMjM5IDIzOSAwIDAgMS0xMi43MyAzMy4xOSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCA0ODAgNDgwIj48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0yNTcgNDgwLjZoLTE3YTI0MCAyNDAgMCAxIDEgMjM3LjUtMjA1aC0zMy42cTMtMTcgMy0zNUEyMDYuOCAyMDYuOCAwIDEgMCAyNDAgNDQ3LjRoMTIzYTIzOSAyMzkgMCAwIDEtMTA2IDMzLjIiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik00MDkgNDExLjlIMjQwYTE3MS4zIDE3MS4zIDAgMSAxIDE2Ny43LTEzNi4zaC0zNGExMzguMyAxMzguMyAwIDAgMC0xMzMuNy0xNzMgMTM4IDEzOCAwIDAgMCAwIDI3NmgxOTdxLTEyLjUgMTgtMjggMzMuMyIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTQ1Ny43IDM0My4xSDI0MGExMDIuNSAxMDIuNSAwIDEgMSA5Ni40LTY3LjVoLTM2LjVBNjkuMyA2OS4zIDAgMSAwIDI0MCAzMTBoMjMwLjVhMjM5IDIzOSAwIDAgMS0xMi44IDMzLjEiLz48L3N2Zz4K\") center / contain no-repeat";

export type OndoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Ondo, brand colour #000000. */
export function OndoLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Ondo", style, ...props }: OndoLogoProps) {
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

export default OndoLogo;
