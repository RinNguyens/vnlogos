// Unity logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2MyI+PHBhdGggZmlsbD0iIzIyMmMzNyIgZD0ibTE2Ni44NzIgMTMxLjIzNyA0NS45MS03OS4yNzUgMjIuMTg0IDc5LjI3NS0yMi4xODUgNzkuMjU2em0tMjIuMzc2IDEyLjg3NCA0NS45MTYgNzkuMjYyLTc5Ljk2Ni0yMC40ODYtNTcuNzctNTguNzc2em00NS45MDYtMTA1LjAzMy00NS45MDYgNzkuMjc1aC05MS44Mmw1Ny43Ny01OC43OHptNjUuNTM5IDY1LjE4TDIyNy45MzMuMDZsLTEwNC41NCAyNy45MjUtMTUuNDc1IDI3LjIwNy0zMS40MDEtLjIyNUwwIDEzMS4yNDRsNzYuNTE3IDc2LjI1OWguMDAzbDMxLjM4OC0uMjMyIDE1LjQ5NyAyNy4yMDcgMTA0LjUyOCAyNy45MkwyNTUuOTQgMTU4LjIybC0xNS45MDYtMjYuOTgyeiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2MyI+PHBhdGggZmlsbD0iI2ZmZmZmZiIgZD0ibTE2Ni44NzIgMTMxLjIzNyA0NS45MS03OS4yNzUgMjIuMTg0IDc5LjI3NS0yMi4xODUgNzkuMjU2em0tMjIuMzc2IDEyLjg3NCA0NS45MTYgNzkuMjYyLTc5Ljk2Ni0yMC40ODYtNTcuNzctNTguNzc2em00NS45MDYtMTA1LjAzMy00NS45MDYgNzkuMjc1aC05MS44Mmw1Ny43Ny01OC43OHptNjUuNTM5IDY1LjE4TDIyNy45MzMuMDZsLTEwNC41NCAyNy45MjUtMTUuNDc1IDI3LjIwNy0zMS40MDEtLjIyNUwwIDEzMS4yNDRsNzYuNTE3IDc2LjI1OWguMDAzbDMxLjM4OC0uMjMyIDE1LjQ5NyAyNy4yMDcgMTA0LjUyOCAyNy45MkwyNTUuOTQgMTU4LjIybC0xNS45MDYtMjYuOTgyeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMTIuOTI5IDQuMjk0IDMuOCAyLjE5M2MuMTM2LjA3Ny4xNDEuMjkgMCAuMzY3bC00LjUxNSAyLjYwOGEuNDIuNDIgMCAwIDEtLjQyNSAwTDcuMjc0IDYuODU0Yy0uMTM5LS4wNzQtLjE0MS0uMjkzIDAtLjM2N2wzLjc5Ny0yLjE5M1YwTDEuMzc2IDUuNTk4djExLjE5NWwzLjcxOC0yLjE0NnYtNC4zODVjLS4wMDMtLjE1Ny4xOC0uMjY5LjMxNy0uMTg0bDQuNTE1IDIuNjA3YS40My40MyAwIDAgMSAuMjE0LjM2OHY1LjIxM2MuMDAyLjE1Ni0uMTgxLjI2OC0uMzE4LjE4NGwtMy44LTIuMTkzLTMuNzE3IDIuMTQ1TDEyIDI0bDkuNjk1LTUuNTk4LTMuNzE3LTIuMTQ1LTMuOCAyLjE5MmMtLjEzNC4wODItLjMyMy0uMDI0LS4zMTgtLjE4M3YtNS4yMTNjMC0uMTU2LjA4Ny0uMjk2LjIxNC0uMzY4bDQuNTE1LTIuNjA3Yy4xMzQtLjA4Mi4zMjIuMDIyLjMxOC4xODR2NC4zODVsMy43MTcgMi4xNDZWNS41OThMMTIuOTMgMFoiLz48L3N2Zz4K\") center / contain no-repeat";

export type UnityLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Unity, brand colour #FFFFFF. */
export function UnityLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Unity", style, ...props }: UnityLogoProps) {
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

export default UnityLogo;
