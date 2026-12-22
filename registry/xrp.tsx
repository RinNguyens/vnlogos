// XRP logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMyMzI5MmYiIHZpZXdCb3g9IjAgMCAxNDQuNCAxMjIuNCI+PHBhdGggZD0iTTAgMGgyMC4zbDI5LjMgMjkuM2M5IDkgMTMuNiAxMS42IDIyLjYgMTEuNlM4NiAzOC4zIDk1IDI5LjNMMTI0LjIgMGgyMC4ybC00MC42IDQxLjhDOTMuMiA1Mi44IDgyLjggNTYgNzIuMiA1NnMtMjEtMy4zLTMxLjUtMTQuMlptMCAxMjIuNGgyMC4zbDI5LjMtMjkuM2M5LTkgMTMuNi0xMS42IDIyLjYtMTEuNlM4NiA4NC4xIDk1IDkzLjFsMjkuMyAyOS4zaDIwLjJsLTQwLjYtNDEuOGMtMTAuNi0xMS0yMS0xNC4yLTMxLjYtMTQuMnMtMjEgMy4zLTMxLjUgMTQuMloiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHZpZXdCb3g9IjAgMCAxNDQuNDQgMTIyLjQxIj48cGF0aCBkPSJNMCAwSDIwLjI2TDQ5LjU2IDI5LjNDNTguNTUgMzguMjkgNjMuMjIgNDAuOTEgNzIuMjIgNDAuOTFTODUuODggMzguMjkgOTQuODggMjkuM0wxMjQuMTcgMEgxNDQuNDRMMTAzLjc3IDQxLjgzQzkzLjE4IDUyLjczIDgyLjgxIDU2LjAyIDcyLjIyIDU2LjAyUzUxLjI2IDUyLjczIDQwLjY3IDQxLjgzWk0wIDEyMi40MUgyMC4yNkw0OS41NiA5My4xMUM1OC41NSA4NC4xMiA2My4yMiA4MS41IDcyLjIyIDgxLjVTODUuODggODQuMTIgOTQuODggOTMuMTFMMTI0LjE3IDEyMi40MUgxNDQuNDRMMTAzLjc3IDgwLjU4QzkzLjE4IDY5LjY4IDgyLjgxIDY2LjM5IDcyLjIyIDY2LjM5UzUxLjI2IDY5LjY4IDQwLjY3IDgwLjU4WiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDE0NC40IDEyMi40Ij48cGF0aCBkPSJNMCAwaDIwLjNsMjkuMyAyOS4zYzkgOSAxMy42IDExLjYgMjIuNiAxMS42Uzg2IDM4LjMgOTUgMjkuM0wxMjQuMiAwaDIwLjJsLTQwLjYgNDEuOEM5My4yIDUyLjggODIuOCA1NiA3Mi4yIDU2cy0yMS0zLjMtMzEuNS0xNC4yWm0wIDEyMi40aDIwLjNsMjkuMy0yOS4zYzktOSAxMy42LTExLjYgMjIuNi0xMS42Uzg2IDg0LjEgOTUgOTMuMWwyOS4zIDI5LjNoMjAuMmwtNDAuNi00MS44Yy0xMC42LTExLTIxLTE0LjItMzEuNi0xNC4ycy0yMSAzLjMtMzEuNSAxNC4yWiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type XrpLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** XRP, brand colour #23292F. */
export function XrpLogo({ size = 48, variant = "icon", color = "currentColor", alt = "XRP", style, ...props }: XrpLogoProps) {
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

export default XrpLogo;
