// Qwen logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1MyI+PHRpdGxlPlF3ZW48L3RpdGxlPjxwYXRoIGZpbGw9IiM2MjNhZTciIGQ9Ik0xMjkuMyAwYTcgNyAwIDAgMSA1LjggMy40bDE1LjMgMjYuNCA2NS4zLS41YTcgNyAwIDAgMSA1LjggMy40bDE2LjkgMjkuMmE3IDcgMCAwIDEgMCA2LjhMMjIyLjggOTVsLS45IDEuMSAzMy4yIDU2LjNhNyA3IDAgMCAxIDAgNi43bC0xNyAyOS43YTcgNyAwIDAgMS01LjggMy41aC0zMC41TDE2OS42IDI0OWE3IDcgMCAwIDEtNS45IDMuNEgxMzBhNyA3IDAgMCAxLTUuOC0zLjRsLTE1LTI2LjdINDEuN0E3IDcgMCAwIDEgMzYgMjE5bC0xNy4zLTI5LjVhNyA3IDAgMCAxIDAtNi44TDM0IDE1Ni4zIDEgMTAwYTcgNyAwIDAgMS0uMS02LjhMMTcuNyA2NGE3IDcgMCAwIDEgNi0zLjNsMzAuNS4zIDEuOC4zTDg5LjMgMy42QTcgNyAwIDAgMSA5NSAuMnoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTgwLjcgOTcuNGgzNmwzMy4zIDU4LjhoLTM0LjVMMTk4LjIgMTI2bC02OC41IDEyMC0xNy4yLTI5LjN6TTU3LjkgNjdsNjkgMTE4LjktMTcuOSAzMC45LTY3LjktLjcgMTcuMy0yOS45IDM0LjguMkwyMy42IDY3ek05NSA2bDE3LjMgMzAtMTcuNSAzMCAxMzguMS0uNi0xNyAyOS44LTEzOCAuMy0xOC0yOS40eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMjMuOTIgMTQuNTUtMy4xLTUuMzggMS40Ny0yLjU0YS42LjYgMCAwIDAgMC0uNTdsLTEuNjQtMi44M2EuNi42IDAgMCAwLS40OS0uMjhoLTYuMkwxMi40OS40YS42LjYgMCAwIDAtLjUtLjI4SDguNzRhLjYuNiAwIDAgMC0uNDkuMjhsLTMuMSA1LjM4SDIuMmEuNi42IDAgMCAwLS41LjI4TC4wOSA4Ljg5YS42LjYgMCAwIDAgMCAuNTZsMy4xIDUuMzgtMS40NyAyLjU1YS42LjYgMCAwIDAgMCAuNTZsMS42MyAyLjgzYS42LjYgMCAwIDAgLjUuMjhoNi4ybDEuNDcgMi41NWEuNi42IDAgMCAwIC40OS4yOGgzLjI3YS42LjYgMCAwIDAgLjQ5LS4yOGwzLjEtNS4zOGgyLjk0YS42LjYgMCAwIDAgLjQ5LS4yOGwxLjYzLTIuODNhLjYuNiAwIDAgMCAwLS41Nk04LjczLjY5bDEuNjQgMi44Mi0xLjY0IDIuODNIMjEuOGwtMS42NCAyLjgzSDcuNDNsLTEuOC0zLjExWm0xLjMgMTkuOGgtNi4ybDEuNjQtMi44M2gzLjI2TDIuMiA2LjM0aDMuMjdsNi4zNyAxMS4wNHptMTAuMTMtNS42NkwxOC41MyAxMiAxMiAyMy4zMmwtMS42NC0yLjg0IDYuMzgtMTEuMDJoMy41OWwzLjEgNS4zN3oiLz48L3N2Zz4K\") center / contain no-repeat";

export type QwenLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Qwen, brand colour #6950EF. */
export function QwenLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Qwen", style, ...props }: QwenLogoProps) {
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

export default QwenLogo;
