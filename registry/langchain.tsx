// LangChain logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM3ZmM4ZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEzLjc5NiAwYTYuOTMgNi45MyAwIDAgMC00LjkxIDIuMDE5TDUuNDUxIDUuNDU1bDMuMjczIDMuMjcgMy40MzItMy40MzJhMi4yODQgMi4yODQgMCAwIDEgMy4yNzcgMCAyLjI4IDIuMjggMCAwIDEgMCAzLjI3NUwxMiAxMi4wMDFsMy4yNzMgMy4yNzMgMy40MzMtMy40MzVjMi42OTItMi42OTIgMi42OTItNy4xMjcgMC05LjgyQTYuOTIgNi45MiAwIDAgMCAxMy43OTYgMG0tNS4wNyA4LjcyOC0zLjQzMyAzLjQzNGMtMi42OTIgMi42OTMtMi42OTIgNy4xMjYgMCA5LjgxOUE2LjkyIDYuOTIgMCAwIDAgMTAuMjAzIDI0YTYuOTMgNi45MyAwIDAgMCA0LjkxMS0yLjAybDMuNDMyLTMuNDMyLTMuMjcxLTMuMjcyLTMuNDMzIDMuNDMzYTIuMjg0IDIuMjg0IDAgMCAxLTMuMjc3IDAgMi4yOCAyLjI4IDAgMCAxIDAtMy4yNzZMMTIgMTJ6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTMuNzk2IDBhNi45MyA2LjkzIDAgMCAwLTQuOTEgMi4wMTlMNS40NTEgNS40NTVsMy4yNzMgMy4yNyAzLjQzMi0zLjQzMmEyLjI4NCAyLjI4NCAwIDAgMSAzLjI3NyAwIDIuMjggMi4yOCAwIDAgMSAwIDMuMjc1TDEyIDEyLjAwMWwzLjI3MyAzLjI3MyAzLjQzMy0zLjQzNWMyLjY5Mi0yLjY5MiAyLjY5Mi03LjEyNyAwLTkuODJBNi45MiA2LjkyIDAgMCAwIDEzLjc5NiAwbS01LjA3IDguNzI4LTMuNDMzIDMuNDM0Yy0yLjY5MiAyLjY5My0yLjY5MiA3LjEyNiAwIDkuODE5QTYuOTIgNi45MiAwIDAgMCAxMC4yMDMgMjRhNi45MyA2LjkzIDAgMCAwIDQuOTExLTIuMDJsMy40MzItMy40MzItMy4yNzEtMy4yNzItMy40MzMgMy40MzNhMi4yODQgMi4yODQgMCAwIDEtMy4yNzcgMCAyLjI4IDIuMjggMCAwIDEgMC0zLjI3NkwxMiAxMnoiLz48L3N2Zz4K\") center / contain no-repeat";

export type LangchainLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** LangChain, brand colour #7FC8FF. */
export function LangchainLogo({ size = 48, variant = "icon", color = "currentColor", alt = "LangChain", style, ...props }: LangchainLogoProps) {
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

export default LangchainLogo;
