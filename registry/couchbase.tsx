// Couchbase logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2VkMjIyNiIgZD0iTTEyOCAwYTEyOCAxMjggMCAxIDAgMCAyNTYgMTI4IDEyOCAwIDAgMCAwLTI1Nm04Ni40IDE1MC40YzAgNy44LTQuNCAxNC41LTEzLjEgMTYtMTUuMSAyLjgtNDYuOCA0LjMtNzMuMyA0LjNzLTU4LjItMS41LTczLjMtNC4yYy04LjctMS42LTEzLjEtOC4zLTEzLjEtMTZ2LTUwYzAtNy43IDYtMTQuOCAxMy4xLTE2YTE3MiAxNzIgMCAwIDEgMjMtMS42YzMuMSAwIDUuNiAyLjQgNS42IDZ2MzVsNDQuOS0xIDQ0LjkgMVY4OWMwLTMuNiAyLjUtNiA1LjYtNiA4IDAgMTguNS44IDIzIDEuNmExNi40IDE2LjQgMCAwIDEgMTMuMSAxNnEtLjUgMjQuOC0uNCA1MCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjAuMTEgMTQuMWExLjQ3IDEuNDYgMCAwIDEtMS4yMyAxLjVjLTEuNDMuMjUtNC4zOS40LTYuODguNHMtNS40NS0uMTUtNi44OC0uNGMtLjgxLS4xMy0xLjIzLS43OC0xLjIzLTEuNVY5LjQyYTEuNTcgMS41NiAwIDAgMSAxLjIzLTEuNSAxNS43MiAxNS42MiAwIDAgMSAyLjE2LS4xNS41NC41MyAwIDAgMSAuNTIuNTV2My4zYzEuNDcgMCAyLjczLS4wOSA0LjItLjA5czIuNzMuMDkgNC4yLjA5VjguMzRhLjU0LjUzIDAgMCAxIC41LS41N2guMDJhMTYgMTUuOSAwIDAgMSAyLjE2LjE0IDEuNTcgMS41NiAwIDAgMSAxLjIzIDEuNXpNMTIuMDEgMGExMiAxMiAwIDEgMCAwIDI0QTEyIDEyIDAgMCAwIDEyIDAiLz48L3N2Zz4K\") center / contain no-repeat";

export type CouchbaseLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Couchbase, brand colour #EA2328. */
export function CouchbaseLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Couchbase", style, ...props }: CouchbaseLogoProps) {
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

export default CouchbaseLogo;
