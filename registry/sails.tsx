// Sails logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iIzI4YTNiMiIgZD0iTTI0LjM0IDI1NS4zMzRTLTczLjA5MiAxMDAuMjkxIDEyNy4zNDEuNDU3djI1NC44Nzd6bTEzNC4wMzMgMFY5Ny4zNnMzMS45OSA1Mi4yMDYgOTcuMDAzIDE1Ny45NzV6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMjQuMzQgMjU1LjMzNFMtNzMuMDkyIDEwMC4yOTEgMTI3LjM0MS40NTd2MjU0Ljg3N3ptMTM0LjAzMyAwVjk3LjM2czMxLjk5IDUyLjIwNiA5Ny4wMDMgMTU3Ljk3NXoiLz48L3N2Zz4K\") center / contain no-repeat";

export type SailsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Sails, brand colour #28A3B2. */
export function SailsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Sails", style, ...props }: SailsLogoProps) {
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

export default SailsLogo;
