// Pytest logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwYTllZGMiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIuNjE1IDB2Ljg4N2gzLjg0VjB6bTUuMDIyIDB2Ljg4N2gzLjg0MlYwem00Ljk1NyAwdi44ODdoMy44NDFWMHptNC45MzUgMHYuODg3aDMuODQyVjB6TTIuNDQ3IDEuODk1YS45MzUuOTM1IDAgMCAwLS45MzUuOTM1YzAgLjUxNy40MTguOTM4LjkzNS45MzhoMTkuMTA2Yy41MTcgMCAuOTM1LS40Mi45MzUtLjkzOGEuOTM1LjkzNSAwIDAgMC0uOTM1LS45MzZ6bS4xNjggMi44NDdWMjRoMy44NFY0Ljc0MnptNS4wMjIgMHYxNS44MDFoMy44NDJ2LTE1Ljh6bTQuOTU3IDB2MTAuNTQ5aDMuODVWNC43NDJ6bTQuOTM1IDB2Ni40OTRoMy44NDJWNC43NDJ6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMi42MTUgMHYuODg3aDMuODRWMHptNS4wMjIgMHYuODg3aDMuODQyVjB6bTQuOTU3IDB2Ljg4N2gzLjg0MVYwem00LjkzNSAwdi44ODdoMy44NDJWMHpNMi40NDcgMS44OTVhLjkzNS45MzUgMCAwIDAtLjkzNS45MzVjMCAuNTE3LjQxOC45MzguOTM1LjkzOGgxOS4xMDZjLjUxNyAwIC45MzUtLjQyLjkzNS0uOTM4YS45MzUuOTM1IDAgMCAwLS45MzUtLjkzNnptLjE2OCAyLjg0N1YyNGgzLjg0VjQuNzQyem01LjAyMiAwdjE1LjgwMWgzLjg0MnYtMTUuOHptNC45NTcgMHYxMC41NDloMy44NVY0Ljc0MnptNC45MzUgMHY2LjQ5NGgzLjg0MlY0Ljc0MnoiLz48L3N2Zz4K\") center / contain no-repeat";

export type PytestLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Pytest, brand colour #0A9EDC. */
export function PytestLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Pytest", style, ...props }: PytestLogoProps) {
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

export default PytestLogo;
