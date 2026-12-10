// Markdown logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIyLjI3IDE5LjM4NUgxLjczQTEuNzMgMS43MyAwIDAgMSAwIDE3LjY1NVY2LjM0NWExLjczIDEuNzMgMCAwIDEgMS43My0xLjczaDIwLjU0QTEuNzMgMS43MyAwIDAgMSAyNCA2LjM0NXYxMS4zMDhhMS43MyAxLjczIDAgMCAxLTEuNzMgMS43MzF6TTUuNzY5IDE1LjkyM3YtNC41bDIuMzA4IDIuODg1IDIuMzA3LTIuODg1djQuNWgyLjMwOFY4LjA3OGgtMi4zMDhsLTIuMzA3IDIuODg1LTIuMzA4LTIuODg1SDMuNDZ2Ny44NDd6TTIxLjIzMiAxMmgtMi4zMDlWOC4wNzdoLTIuMzA3VjEyaC0yLjMwOGwzLjQ2MSA0LjAzOXoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIyLjI3IDE5LjM4NUgxLjczQTEuNzMgMS43MyAwIDAgMSAwIDE3LjY1NVY2LjM0NWExLjczIDEuNzMgMCAwIDEgMS43My0xLjczaDIwLjU0QTEuNzMgMS43MyAwIDAgMSAyNCA2LjM0NXYxMS4zMDhhMS43MyAxLjczIDAgMCAxLTEuNzMgMS43MzF6TTUuNzY5IDE1LjkyM3YtNC41bDIuMzA4IDIuODg1IDIuMzA3LTIuODg1djQuNWgyLjMwOFY4LjA3OGgtMi4zMDhsLTIuMzA3IDIuODg1LTIuMzA4LTIuODg1SDMuNDZ2Ny44NDd6TTIxLjIzMiAxMmgtMi4zMDlWOC4wNzdoLTIuMzA3VjEyaC0yLjMwOGwzLjQ2MSA0LjAzOXoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjIuMjcgMTkuMzg1SDEuNzNBMS43MyAxLjczIDAgMCAxIDAgMTcuNjU1VjYuMzQ1YTEuNzMgMS43MyAwIDAgMSAxLjczLTEuNzNoMjAuNTRBMS43MyAxLjczIDAgMCAxIDI0IDYuMzQ1djExLjMwOGExLjczIDEuNzMgMCAwIDEtMS43MyAxLjczMXpNNS43NjkgMTUuOTIzdi00LjVsMi4zMDggMi44ODUgMi4zMDctMi44ODV2NC41aDIuMzA4VjguMDc4aC0yLjMwOGwtMi4zMDcgMi44ODUtMi4zMDgtMi44ODVIMy40NnY3Ljg0N3pNMjEuMjMyIDEyaC0yLjMwOVY4LjA3N2gtMi4zMDdWMTJoLTIuMzA4bDMuNDYxIDQuMDM5eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type MarkdownLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Markdown, brand colour #000000. */
export function MarkdownLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Markdown", style, ...props }: MarkdownLogoProps) {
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

export default MarkdownLogo;
