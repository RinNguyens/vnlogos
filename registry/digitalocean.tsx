// DigitalOcean logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkRpZ2l0YWwgT2NlYW48L3RpdGxlPjxwYXRoIGZpbGw9IiMwMDgwZmYiIGQ9Ik0xMjggMjA2LjU1VjI1NmM4My44MSAwIDE0OS4wNy04MC45NyAxMjEuNjUtMTY4LjhBMTIzLjggMTIzLjggMCAwIDAgMTY4LjggNi4zNkM4MC45Ny0yMS4wNyAwIDQ0LjE5IDAgMTI4aDQ5LjU2bC4wMS0uMDFjLjAxLTUyLjYgNTIuMDctOTMuMjYgMTA3LjM2LTczLjJhNzQuMiA3NC4yIDAgMCAxIDQ0LjI3IDQ0LjI2YzIwLjA3IDU1LjI3LTIwLjUzIDEwNy4zLTczLjA5IDEwNy4zN3YtNDkuMjhINzguNjl2NDkuNDF6bS00OS4zMiAzNy45OEg0MC43MXYtMzcuOThoMzcuOTh6bS0zNy45NS0zNy45N0g4Ljl2LTMxLjgybC4wMi0uMDJoMzEuODJ6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuMDQgMEExMiAxMiAwIDAgMCAuMDEgMTJoNC42M2E3LjQgNy40IDAgMCAxIDEwLjA3LTYuODYgNyA3IDAgMCAxIDQuMTQgNC4xNSA3LjM4IDcuMzggMCAwIDEtNi44NCAxMC4wNnYtNC42MUg3LjR2NC42MkgxMlYyNGM3Ljg2IDAgMTMuOTctNy41OSAxMS40LTE1LjgzQTExLjYgMTEuNiAwIDAgMCAxNS44Mi42YTEzIDEzIDAgMCAwLTMuNzgtLjZNNy4zOSAxOS4zNkgzLjgzdjMuNTdoMy41NnptLTMuNTYgMHYtMi45OEguODV2Mi45OHoiLz48L3N2Zz4K\") center / contain no-repeat";

export type DigitaloceanLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** DigitalOcean, brand colour #0080FF. */
export function DigitaloceanLogo({ size = 48, variant = "icon", color = "currentColor", alt = "DigitalOcean", style, ...props }: DigitaloceanLogoProps) {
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

export default DigitaloceanLogo;
