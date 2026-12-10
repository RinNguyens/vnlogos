// Meilisearch logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZjVjYWEiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTYuNTA1IDE4Ljk5OCA0LjQzNC0xMS4zNDVhNC4xNyA0LjE3IDAgMCAxIDMuODgyLTIuNjUxaDIuNjc0bC00LjQzNCAxMS4zNDVhNC4xNyA0LjE3IDAgMCAxLTMuODgzIDIuNjUxem02LjUwNSAwIDQuNDM0LTExLjM0NWE0LjE3IDQuMTcgMCAwIDEgMy44ODMtMi42NTFIMjRsLTQuNDM0IDExLjM0NWE0LjE3IDQuMTcgMCAwIDEtMy44ODIgMi42NTF6bS0xMy4wMSAwTDQuNDM0IDcuNjUzYTQuMTcgNC4xNyAwIDAgMSAzLjg4Mi0yLjY1MWgyLjY3NEw2LjU1NiAxNi4zNDdhNC4xNyA0LjE3IDAgMCAxLTMuODgzIDIuNjUxeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtNi41MDUgMTguOTk4IDQuNDM0LTExLjM0NWE0LjE3IDQuMTcgMCAwIDEgMy44ODItMi42NTFoMi42NzRsLTQuNDM0IDExLjM0NWE0LjE3IDQuMTcgMCAwIDEtMy44ODMgMi42NTF6bTYuNTA1IDAgNC40MzQtMTEuMzQ1YTQuMTcgNC4xNyAwIDAgMSAzLjg4My0yLjY1MUgyNGwtNC40MzQgMTEuMzQ1YTQuMTcgNC4xNyAwIDAgMS0zLjg4MiAyLjY1MXptLTEzLjAxIDBMNC40MzQgNy42NTNhNC4xNyA0LjE3IDAgMCAxIDMuODgyLTIuNjUxaDIuNjc0TDYuNTU2IDE2LjM0N2E0LjE3IDQuMTcgMCAwIDEtMy44ODMgMi42NTF6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type MeilisearchLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Meilisearch, brand colour #FF5CAA. */
export function MeilisearchLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Meilisearch", style, ...props }: MeilisearchLogoProps) {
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

export default MeilisearchLogo;
