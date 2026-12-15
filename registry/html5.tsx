// HTML5 logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDM2MSI+PHBhdGggZmlsbD0iI2U0NGQyNiIgZD0iTTI1NS41NiA3MC43NyAyMzIuMyAzMzEuMTNsLTEwNC40NyAyOC45Ni0xMDQuMTgtMjguOTJMLjQ1IDcwLjc3eiIvPjxwYXRoIGZpbGw9IiNmMTY1MjkiIGQ9Im0xMjggMzM3Ljk1IDg0LjQyLTIzLjQgMTkuODYtMjIyLjVIMTI4eiIvPjxwYXRoIGZpbGw9IiNlYmViZWIiIGQ9Ik04Mi44MiAxNTUuOTNIMTI4VjEyNEg0Ny45MmwuNzYgOC41NyA3Ljg1IDg4LjAxSDEyOHYtMzEuOTNIODUuNzR6bTcuMiA4MC42MUg1Ny45Nmw0LjQ3IDUwLjE1IDY1LjQyIDE4LjE2LjE1LS4wNHYtMzMuMjNsLS4xNC4wNC0zNS41Ny05LjZ6Ii8+PHBhdGggZD0iTTI0LjE4IDBoMTYuMjN2MTYuMDRoMTQuODVWMGgxNi4yM3Y0OC41Nkg1NS4yNlYzMi4zSDQwLjR2MTYuMjZIMjQuMTh6bTY4LjY1IDE2LjFINzguNTRWMGg0NC44MnYxNi4xaC0xNC4zdjMyLjQ2SDkyLjgzek0xMzAuNDcgMGgxNi45MmwxMC40MSAxNy4wNkwxNjguMiAwaDE2LjkzdjQ4LjU2aC0xNi4xNlYyNC40OUwxNTcuOCA0MS43NmgtLjI4bC0xMS4xNy0xNy4yN3YyNC4wN2gtMTUuODh6bTYyLjc0IDBoMTYuMjR2MzIuNWgyMi44MnYxNi4wNkgxOTMuMnoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTI3Ljg5IDIyMC41N2gzOS4zM0wxNjMuNSAyNjJsLTM1LjYyIDkuNjJ2MzMuMjJsNjUuNDctMTguMTQuNDgtNS40IDcuNS04NC4wOC43OS04LjU3aC03NC4yNHptMC02NC43MnYuMDhoNzcuMTRsLjY0LTcuMTggMS40Ni0xNi4xOS43Ni04LjU2aC04MHoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDM2MSI+PHBhdGggZmlsbD0iI2U0NGQyNiIgZD0iTTI1NS41NiA3MC43NyAyMzIuMyAzMzEuMTNsLTEwNC40NyAyOC45Ni0xMDQuMTgtMjguOTJMLjQ1IDcwLjc3eiIvPjxwYXRoIGZpbGw9IiNmMTY1MjkiIGQ9Im0xMjggMzM3Ljk1IDg0LjQyLTIzLjQgMTkuODYtMjIyLjVIMTI4eiIvPjxwYXRoIGZpbGw9IiMwYTBhMGEiIGQ9Ik04Mi44MiAxNTUuOTNIMTI4VjEyNEg0Ny45MmwuNzYgOC41NyA3Ljg1IDg4LjAxSDEyOHYtMzEuOTNIODUuNzR6bTcuMiA4MC42MUg1Ny45Nmw0LjQ3IDUwLjE1IDY1LjQyIDE4LjE2LjE1LS4wNHYtMzMuMjNsLS4xNC4wNC0zNS41Ny05LjZ6Ii8+PHBhdGggZD0iTTI0LjE4IDBoMTYuMjN2MTYuMDRoMTQuODVWMGgxNi4yM3Y0OC41Nkg1NS4yNlYzMi4zSDQwLjR2MTYuMjZIMjQuMTh6bTY4LjY1IDE2LjFINzguNTRWMGg0NC44MnYxNi4xaC0xNC4zdjMyLjQ2SDkyLjgzek0xMzAuNDcgMGgxNi45MmwxMC40MSAxNy4wNkwxNjguMiAwaDE2LjkzdjQ4LjU2aC0xNi4xNlYyNC40OUwxNTcuOCA0MS43NmgtLjI4bC0xMS4xNy0xNy4yN3YyNC4wN2gtMTUuODh6bTYyLjc0IDBoMTYuMjR2MzIuNWgyMi44MnYxNi4wNkgxOTMuMnoiLz48cGF0aCBmaWxsPSIjMGEwYTBhIiBkPSJNMTI3Ljg5IDIyMC41N2gzOS4zM0wxNjMuNSAyNjJsLTM1LjYyIDkuNjJ2MzMuMjJsNjUuNDctMTguMTQuNDgtNS40IDcuNS04NC4wOC43OS04LjU3aC03NC4yNHptMC02NC43MnYuMDhoNzcuMTRsLjY0LTcuMTggMS40Ni0xNi4xOS43Ni04LjU2aC04MHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMS41IDBoMjFsLTEuOTEgMjEuNTYzTDExLjk3NyAyNGwtOC41NjQtMi40Mzh6bTcuMDMxIDkuNzUtLjIzMi0yLjcxOCAxMC4wNTkuMDAzLjIzLTIuNjIyTDUuNDEyIDQuNDFsLjY5OCA4LjAxaDkuMTI2bC0uMzI2IDMuNDI2LTIuOTEuODA0LTIuOTU1LS44MS0uMTg4LTIuMTFINi4yNDhsLjMzIDQuMTcxTDEyIDE5LjM1MWw1LjM3OS0xLjQ0My43NDQtOC4xNTd6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type Html5LogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** HTML5, brand colour #E34F26. */
export function Html5Logo({ size = 48, variant = "icon", color = "currentColor", alt = "HTML5", style, ...props }: Html5LogoProps) {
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

export default Html5Logo;
