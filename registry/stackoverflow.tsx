// Stack Overflow logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMwNCI+PHBhdGggZmlsbD0iI2JjYmJiYiIgZD0iTTIxNi4zMyAyNzYuMTg4di04MS4yMTFoMjYuOTUzdjEwOC4xNjVIMFYxOTQuOTc3aDI2Ljk1NHY4MS4yMXoiLz48cGF0aCBmaWxsPSIjZjQ4MDIzIiBkPSJtNTYuNzA4IDE4Ny4yNzYgMTMyLjMxOCAyNy42NTQgNS42LTI2LjYwNEw2Mi4zMSAxNjAuNjcyem0xNy41MDItNjMuMDA5IDEyMi41MTcgNTcuMDU4IDExLjIwMi0yNC41MDNMODUuNDEyIDk5LjQxNHptMzMuOTU1LTYwLjIwOCAxMDMuOTY0IDg2LjQ2MiAxNy4xNTItMjAuNjUzLTEwMy45NjQtODYuNDYyek0xNzUuMzc1IDAgMTUzLjY3IDE2LjEwMmw4MC41MTEgMTA4LjUxNSAyMS43MDMtMTYuMTAyek01My45MDYgMjQ4Ljg4NGgxMzUuMTE5VjIyMS45M0g1My45MDd6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMTUuNzI1IDAtMS43MiAxLjI3NyA2LjM5IDguNTg4IDEuNzE2LTEuMjc3em0tMy45NCAzLjQxOC0xLjM2OSAxLjY0NCA4LjIyNSA2Ljg1IDEuMzY5LTEuNjQ0em0tMy4xNSA0LjQ2NS0uOTA1IDEuOTQgOS43MDIgNC41MTcuOTA0LTEuOTR6bS0xLjg1IDQuODYtLjQ0IDIuMDkzIDEwLjQ3MyAyLjIwMS40NC0yLjA5Mi0xMC40NzMtMi4yMDN6TTEuODkgMTUuNDdWMjRoMTkuMTl2LTguNTNoLTIuMTMzdjYuMzk3SDQuMDIxdi02LjM5NnptNC4yNjUgMi4xMzN2Mi4xM2gxMC42NnYtMi4xM0g2LjE1NFoiLz48L3N2Zz4K\") center / contain no-repeat";

export type StackoverflowLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Stack Overflow, brand colour #F58025. */
export function StackoverflowLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Stack Overflow", style, ...props }: StackoverflowLogoProps) {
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

export default StackoverflowLogo;
