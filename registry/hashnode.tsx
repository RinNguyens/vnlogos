// Hashnode logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48cGF0aCBmaWxsPSIjMjk2MmZmIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xNy41OTEgODUuNTMzYy0yMy40NTUgMjMuNDU1LTIzLjQ1NSA2MS40NzkgMCA4NC45MzJsNjcuOTQzIDY3Ljk0NGMyMy40NTUgMjMuNDUzIDYxLjQ3OSAyMy40NTMgODQuOTMyIDBsNjcuOTQ0LTY3Ljk0NGMyMy40NTMtMjMuNDU1IDIzLjQ1My02MS40OCAwLTg0LjkzMkwxNzAuNDY2IDE3LjU5Yy0yMy40NTUtMjMuNDUyLTYxLjQ4LTIzLjQ1Mi04NC45MzIgMHptMTQwLjEzNCA3Mi4xOTNjMTYuNDE4LTE2LjQxOSAxNi40MTgtNDMuMDM2IDAtNTkuNDUyLTE2LjQxNy0xNi40MTktNDMuMDM0LTE2LjQxOS01OS40NSAwLTE2LjQxOSAxNi40MTgtMTYuNDE5IDQzLjAzMyAwIDU5LjQ1MiAxNi40MTggMTYuNDE2IDQzLjAzMyAxNi40MTYgNTkuNDUyIDB6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMjIuMzUxIDguMDE5LTYuMzctNi4zN2E1LjYzIDUuNjMgMCAwIDAtNy45NjIgMGwtNi4zNyA2LjM3YTUuNjMgNS42MyAwIDAgMCAwIDcuOTYybDYuMzcgNi4zN2E1LjYzIDUuNjMgMCAwIDAgNy45NjIgMGw2LjM3LTYuMzdhNS42MyA1LjYzIDAgMCAwIDAtNy45NjJNMTIgMTUuOTUzYTMuOTUzIDMuOTUzIDAgMSAxIDAtNy45MDYgMy45NTMgMy45NTMgMCAwIDEgMCA3LjkwNiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type HashnodeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Hashnode, brand colour #2962FF. */
export function HashnodeLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Hashnode", style, ...props }: HashnodeLogoProps) {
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

export default HashnodeLogo;
