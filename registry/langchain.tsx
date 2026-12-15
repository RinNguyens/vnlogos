// LangChain logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM3ZmM4ZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEzLjggMGE3IDcgMCAwIDAtNC45MSAyLjAyTDUuNDUgNS40NmwzLjI3IDMuMjcgMy40NC0zLjQ0YTIuMyAyLjMgMCAwIDEgMy4yNyAwIDIuMyAyLjMgMCAwIDEgMCAzLjI4TDEyIDEybDMuMjcgMy4yNyAzLjQ0LTMuNDNhNyA3IDAgMCAwIDAtOS44MkE3IDcgMCAwIDAgMTMuOCAwTTguNzMgOC43M2wtMy40NCAzLjQzYTcgNyAwIDAgMCAwIDkuODJBNyA3IDAgMCAwIDEwLjIgMjRhNyA3IDAgMCAwIDQuOTEtMi4wMmwzLjQ0LTMuNDMtMy4yOC0zLjI3LTMuNDMgMy40M2EyLjMgMi4zIDAgMCAxLTMuMjggMCAyLjMgMi4zIDAgMCAxIDAtMy4yOEwxMiAxMnoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTMuOCAwYTcgNyAwIDAgMC00LjkxIDIuMDJMNS40NSA1LjQ2bDMuMjcgMy4yNyAzLjQ0LTMuNDRhMi4zIDIuMyAwIDAgMSAzLjI3IDAgMi4zIDIuMyAwIDAgMSAwIDMuMjhMMTIgMTJsMy4yNyAzLjI3IDMuNDQtMy40M2E3IDcgMCAwIDAgMC05LjgyQTcgNyAwIDAgMCAxMy44IDBNOC43MyA4LjczbC0zLjQ0IDMuNDNhNyA3IDAgMCAwIDAgOS44MkE3IDcgMCAwIDAgMTAuMiAyNGE3IDcgMCAwIDAgNC45MS0yLjAybDMuNDQtMy40My0zLjI4LTMuMjctMy40MyAzLjQzYTIuMyAyLjMgMCAwIDEtMy4yOCAwIDIuMyAyLjMgMCAwIDEgMC0zLjI4TDEyIDEyeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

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
