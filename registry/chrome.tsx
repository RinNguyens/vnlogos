// Chrome logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkdvb2dsZSBDaHJvbWU8L3RpdGxlPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMjggMTk5LjJhNzEuMiA3MS4yIDAgMSAwIDAtMTQyLjQgNzEuMiA3MS4yIDAgMCAwIDAgMTQyLjQiLz48cGF0aCBmaWxsPSIjMjI5MzQyIiBkPSJNMzUuOSA5M3EtOC0xMy44LTE4LjctMjlBMTI4IDEyOCAwIDAgMCAxMjggMjU2cTE3LjctMjQuOCAyNC0zNS43IDEyLjItMjEgMzEuNC02MC4zYTY0IDY0IDAgMCAxLTExMC44IDBxLTI2LjItNDguOC0zNi43LTY3Ii8+PHBhdGggZmlsbD0iI2ZiYzExNiIgZD0iTTEyOCAyNTZhMTI4IDEyOCAwIDAgMCAxMjgtMTI4IDEyOCAxMjggMCAwIDAtMTcuMi02NHEtMzYuMy0zLjYtNTMuNi0zLjYtMTkuNyAwLTU3LjIgMy42YTY0IDY0IDAgMCAxIDU1LjQgMzIgNjQgNjQgMCAwIDEgMCA2NHoiLz48cGF0aCBmaWxsPSIjMWE3M2U4IiBkPSJNMTI4IDE3OC43YTUwLjcgNTAuNyAwIDEgMCAwLTEwMS40IDUwLjcgNTAuNyAwIDAgMCAwIDEwMS40Ii8+PHBhdGggZmlsbD0iI2UzM2IyZSIgZD0iTTEyOCA2NGgxMTAuOGExMjggMTI4IDAgMCAwLTIyMS42IDBsNTUuNCA5NkE2NCA2NCAwIDAgMSAxMjggNjQiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMGExMiAxMiAwIDAgMC05LjM3IDQuNWwzLjk1IDYuODVBNS40NSA1LjQ1IDAgMCAxIDEyIDYuNTVoMTAuN0ExMiAxMiAwIDAgMCAxMiAwTTEuOTMgNS40N0ExMiAxMiAwIDAgMCAwIDEyYTEyIDEyIDAgMCAwIDEwLjE5IDExLjg2bDMuOTUtNi44NGE1LjQ1IDUuNDUgMCAwIDEtNi44Ni0yLjN6bTEzLjM0IDIuMTdhNS40NSA1LjQ1IDAgMCAxIDEuNDUgNy4wOWwtNS4zNCA5LjI1cS4zLjAyLjYyLjAyQTEyIDEyIDAgMCAwIDIzLjE4IDcuNjR6TTEyIDE2LjM2YTQuMzYgNC4zNiAwIDEgMSAwLTguNzIgNC4zNiA0LjM2IDAgMCAxIDAgOC43MiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type ChromeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Chrome, brand colour #4285F4. */
export function ChromeLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Chrome", style, ...props }: ChromeLogoProps) {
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

export default ChromeLogo;
