// Loom logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkxvb208L3RpdGxlPjxwYXRoIGZpbGw9IiM2MjVkZjUiIGQ9Ik0yNTYgMTEzLjc3aC03NC44Nmw2NC44My0zNy40My0xNC4yNC0yNC42Ny02NC44MiAzNy40MyAzNy40Mi02NC44My0yNC42Ny0xNC4yNC0zNy40MiA2NC44MlYwaC0yOC40OHY3NC44Nkw3Ni4zMyAxMC4wMyA1MS42NyAyNC4yNyA4OS4xIDg5LjA5IDI0LjI3IDUxLjY3IDEwLjAzIDc2LjMzbDY0LjgzIDM3LjQzSDB2MjguNDhoNzQuODVsLTY0LjgyIDM3LjQzIDE0LjI0IDI0LjY2IDY0LjgyLTM3LjQyLTM3LjQzIDY0LjgyIDI0LjY3IDE0LjI0IDM3LjQyLTY0LjgzVjI1NmgyOC40OHYtNzQuODVsMzcuNDIgNjQuODIgMjQuNjctMTQuMjQtMzcuNDMtNjQuODMgNjQuODMgMzcuNDMgMTQuMjQtMjQuNjctNjQuODMtMzcuNDJoNzQuODV2LTI4LjQ4em0tMTI4IDUyLjk2YTM4Ljg3IDM4Ljg3IDAgMSAxIDAtNzcuNzUgMzguODcgMzguODcgMCAwIDEgMCA3Ny43NSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjQgMTAuNjY1aC03LjAxOGw2LjA3OC0zLjUwOS0xLjMzNS0yLjMxMi02LjA3OCAzLjUwOSAzLjUwOC02LjA3N0wxNi44NDMuOTRsLTMuNTA4IDYuMDc3VjBoLTIuNjd2Ny4wMThMNy4xNTYuOTQgNC44NDQgMi4yNzVsMy41MDkgNi4wNzctNi4wNzgtMy41MDhMLjk0IDcuMTU2bDYuMDc4IDMuNTA5SDB2Mi42N2g3LjAxN0wuOTQgMTYuODQ0bDEuMzM1IDIuMzEzIDYuMDc3LTMuNTA4LTMuNTA5IDYuMDc3IDIuMzEyIDEuMzM1IDMuNTA5LTYuMDc4VjI0aDIuNjd2LTcuMDE3bDMuNTA4IDYuMDc3IDIuMzEyLTEuMzM1LTMuNTA5LTYuMDc4IDYuMDc4IDMuNTA5IDEuMzM1LTIuMzEzLTYuMDc3LTMuNTA4aDcuMDE3di0yLjY3em0tMTIgNC45NjZhMy42NDUgMy42NDUgMCAxIDEgMC03LjI5IDMuNjQ1IDMuNjQ1IDAgMCAxIDAgNy4yOSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type LoomLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Loom, brand colour #625DF5. */
export function LoomLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Loom", style, ...props }: LoomLogoProps) {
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

export default LoomLogo;
