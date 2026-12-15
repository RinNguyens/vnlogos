// Twitch logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2OCI+PHBhdGggZmlsbD0iIzVhM2U4NSIgZD0iTTE3LjUgMCAwIDQ2LjZ2MTg2LjJoNjR2MzQuOWgzNWwzNC44LTM1aDUyLjRMMjU2IDE2M1Ywem0yMy4yIDIzLjNoMTkydjEyOEwxOTIgMTkyaC02NGwtMzQuOSAzNXYtMzVINDAuN3ptNjQgMTE2LjRIMTI4VjY5LjhoLTIzLjN6bTY0IDBIMTkyVjY5LjhoLTIzLjN6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2OCI+PHBhdGggZmlsbD0iIzZmNGRhNCIgZD0iTTE3LjUgMCAwIDQ2LjZ2MTg2LjJoNjR2MzQuOWgzNWwzNC44LTM1aDUyLjRMMjU2IDE2M1Ywem0yMy4yIDIzLjNoMTkydjEyOEwxOTIgMTkyaC02NGwtMzQuOSAzNXYtMzVINDAuN3ptNjQgMTE2LjRIMTI4VjY5LjhoLTIzLjN6bTY0IDBIMTkyVjY5LjhoLTIzLjN6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuNTcxIDQuNzE0aDEuNzE1djUuMTQzSDExLjU3em00LjcxNSAwSDE4djUuMTQzaC0xLjcxNHpNNiAwIDEuNzE0IDQuMjg2djE1LjQyOGg1LjE0M1YyNGw0LjI4Ni00LjI4NmgzLjQyOEwyMi4yODYgMTJWMHptMTQuNTcxIDExLjE0My0zLjQyOCAzLjQyOGgtMy40MjlsLTMgM3YtM0g2Ljg1N1YxLjcxNGgxMy43MTRaIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type TwitchLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Twitch, brand colour #9146FF. */
export function TwitchLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Twitch", style, ...props }: TwitchLogoProps) {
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

export default TwitchLogo;
