// Google AI Studio logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2NiI+PHRpdGxlPkdvb2dsZSBBSSBTdHVkaW88L3RpdGxlPjxwYXRoIGQ9Ik0xMDcuMyAyNy40YTg3IDg3IDAgMCAwLTkuOSAxOC4zSDU0LjhhMzYuNSAzNi41IDAgMCAwLTM2LjUgMzYuNVYyMTBhMzYuNSAzNi41IDAgMCAwIDM2LjUgMzYuNWgxMjcuOWEzNi41IDM2LjUgMCAwIDAgMzYuNS0zNi41di01NmE4NyA4NyAwIDAgMCAxOC4zLTEzLjJWMjEwYTU1IDU1IDAgMCAxLTU0LjggNTQuN0g1NC44QTU1IDU1IDAgMCAxIDAgMjEwLjFWODJhNTUgNTUgMCAwIDEgNTQuOC01NC43eiIvPjxwYXRoIGQ9Ik0yNDAuOSA2MS4yYTg4IDg4IDAgMCAxLTQ2LjQtNDYuNCA4MiA4MiAwIDAgMS00LjItMTIuNCAzIDMgMCAwIDAtMy0yLjQgMyAzIDAgMCAwLTMuMSAyLjQgODIgODIgMCAwIDEtNC4yIDEyLjRxLTYuOSAxNS45LTE4LjcgMjcuN2E4OCA4OCAwIDAgMS0yNy43IDE4LjcgODIgODIgMCAwIDEtMTIuNSA0LjMgMyAzIDAgMCAwLTIuNCAzYzAgMS40IDEgMi43IDIuNCAzYTgyIDgyIDAgMCAxIDEyLjUgNC4zIDg4IDg4IDAgMCAxIDI3LjcgMTguNnExMS44IDEyIDE4LjcgMjcuOGE4MiA4MiAwIDAgMSA0LjIgMTIuNCAzIDMgMCAwIDAgMyAyLjQgMyAzIDAgMCAwIDMtMi40IDgyIDgyIDAgMCAxIDQuMy0xMi40IDg4IDg4IDAgMCAxIDQ2LjQtNDYuNCA4MiA4MiAwIDAgMSAxMi40LTQuMyAzIDMgMCAwIDAgMi40LTMgMyAzIDAgMCAwLTIuNC0zIDgyIDgyIDAgMCAxLTEyLjQtNC4zIi8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2NiI+PHRpdGxlPkdvb2dsZSBBSSBTdHVkaW88L3RpdGxlPjxwYXRoIGQ9Ik0xMDcuMzQgMjcuNGE4NyA4NyAwIDAgMC05Ljk0IDE4LjI2SDU0LjhBMzYuNTMgMzYuNTMgMCAwIDAgMTguMjcgODIuMnYxMjcuODZhMzYuNTMgMzYuNTMgMCAwIDAgMzYuNTMgMzYuNTNoMTI3Ljg1YTM2LjUzIDM2LjUzIDAgMCAwIDM2LjUzLTM2LjUzdi01NmE4NyA4NyAwIDAgMCAxOC4yNy0xMy4xNXY2OS4xNWE1NC44IDU0LjggMCAwIDEtNTQuOCA1NC44SDU0LjhBNTQuOCA1NC44IDAgMCAxIDAgMjEwLjA1VjgyLjJhNTQuOCA1NC44IDAgMCAxIDU0LjgtNTQuOHoiLz48cGF0aCBkPSJNMjQwLjg3IDYxLjI0YTg4IDg4IDAgMCAxLTI3LjctMTguNyA4OCA4OCAwIDAgMS0xOC43LTI3LjcgODIgODIgMCAwIDEtNC4yMS0xMi40NkEzLjE0IDMuMTQgMCAwIDAgMTg3LjIyIDBhMy4xIDMuMSAwIDAgMC0zLjA0IDIuMzggODIgODIgMCAwIDEtNC4yMiAxMi40NnEtNi44MSAxNS44My0xOC42OSAyNy43YTg4IDg4IDAgMCAxLTI3LjcgMTguNyA4MiA4MiAwIDAgMS0xMi40NyA0LjIyIDMuMTQgMy4xNCAwIDAgMC0yLjM4IDMuMDRjMCAxLjQzLjk4IDIuNjggMi4zOCAzLjAzYTgyIDgyIDAgMCAxIDEyLjQ2IDQuMjIgODggODggMCAwIDEgMjcuNzEgMTguN3ExMS44OCAxMS44NyAxOC43IDI3LjdhODIgODIgMCAwIDEgNC4yMSAxMi40NyAzLjEgMy4xIDAgMCAwIDMuMDQgMi4zNyAzLjE0IDMuMTQgMCAwIDAgMy4wNC0yLjM3IDgyIDgyIDAgMCAxIDQuMjItMTIuNDcgODggODggMCAwIDEgMTguNjktMjcuNyA4OCA4OCAwIDAgMSAyNy43LTE4LjcgODIgODIgMCAwIDEgMTIuNDctNC4yMiAzLjE0IDMuMTQgMCAwIDAgMi4zNy0zLjAzIDMuMTQgMy4xNCAwIDAgMC0yLjM3LTMuMDQgODIgODIgMCAwIDEtMTIuNDctNC4yMiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgcHJlc2VydmVBc3BlY3RSYXRpbz0ieE1pZFlNaWQiIHZpZXdCb3g9IjAgMCAyNTYgMjY2Ij48dGl0bGU+R29vZ2xlIEFJIFN0dWRpbzwvdGl0bGU+PHBhdGggZD0iTTEwNy4zIDI3LjRhODcgODcgMCAwIDAtOS45IDE4LjNINTQuOGEzNi41IDM2LjUgMCAwIDAtMzYuNSAzNi41VjIxMGEzNi41IDM2LjUgMCAwIDAgMzYuNSAzNi41aDEyNy45YTM2LjUgMzYuNSAwIDAgMCAzNi41LTM2LjV2LTU2YTg3IDg3IDAgMCAwIDE4LjMtMTMuMlYyMTBhNTUgNTUgMCAwIDEtNTQuOCA1NC43SDU0LjhBNTUgNTUgMCAwIDEgMCAyMTAuMVY4MmE1NSA1NSAwIDAgMSA1NC44LTU0Ljd6Ii8+PHBhdGggZD0iTTI0MC45IDYxLjJhODggODggMCAwIDEtNDYuNC00Ni40IDgyIDgyIDAgMCAxLTQuMi0xMi40IDMgMyAwIDAgMC0zLTIuNCAzIDMgMCAwIDAtMy4xIDIuNCA4MiA4MiAwIDAgMS00LjIgMTIuNHEtNi45IDE1LjktMTguNyAyNy43YTg4IDg4IDAgMCAxLTI3LjcgMTguNyA4MiA4MiAwIDAgMS0xMi41IDQuMyAzIDMgMCAwIDAtMi40IDNjMCAxLjQgMSAyLjcgMi40IDNhODIgODIgMCAwIDEgMTIuNSA0LjMgODggODggMCAwIDEgMjcuNyAxOC42cTExLjggMTIgMTguNyAyNy44YTgyIDgyIDAgMCAxIDQuMiAxMi40IDMgMyAwIDAgMCAzIDIuNCAzIDMgMCAwIDAgMy0yLjQgODIgODIgMCAwIDEgNC4zLTEyLjQgODggODggMCAwIDEgNDYuNC00Ni40IDgyIDgyIDAgMCAxIDEyLjQtNC4zIDMgMyAwIDAgMCAyLjQtMyAzIDMgMCAwIDAtMi40LTMgODIgODIgMCAwIDEtMTIuNC00LjMiLz48L3N2Zz4K\") center / contain no-repeat";

export type GoogleAistudioLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Google AI Studio. */
export function GoogleAistudioLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Google AI Studio", style, ...props }: GoogleAistudioLogoProps) {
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

export default GoogleAistudioLogo;
