// Steam Deck logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxYTlmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTguOTk5IDB2NC4zMDljNC4yNDIgMCA3LjY5NCAzLjQ1IDcuNjk0IDcuNjkxcy0zLjQ1MiA3LjY5MS03LjY5NCA3LjY5MVYyNGM2LjYxNyAwIDEyLTUuMzgzIDEyLTEycy01LjM4My0xMi0xMi0xMm0wIDYuMDExYy0zLjMxMyAwLTYgMi42ODctNS45OTggNmE1Ljk5OSA1Ljk5OSAwIDEgMCA1Ljk5OC02Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNOC45OTkgMHY0LjMwOWM0LjI0MiAwIDcuNjk0IDMuNDUgNy42OTQgNy42OTFzLTMuNDUyIDcuNjkxLTcuNjk0IDcuNjkxVjI0YzYuNjE3IDAgMTItNS4zODMgMTItMTJzLTUuMzgzLTEyLTEyLTEybTAgNi4wMTFjLTMuMzEzIDAtNiAyLjY4Ny01Ljk5OCA2YTUuOTk5IDUuOTk5IDAgMSAwIDUuOTk4LTYiLz48L3N2Zz4K\") center / contain no-repeat";

export type SteamDeckLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Steam Deck, brand colour #1A9FFF. */
export function SteamDeckLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Steam Deck", style, ...props }: SteamDeckLogoProps) {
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

export default SteamDeckLogo;
