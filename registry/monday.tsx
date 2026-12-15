// Monday logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE1NiI+PHBhdGggZmlsbD0iI2Y2MmI1NCIgZD0iTTMxLjggMTUzLjVBMzIgMzIgMCAwIDEgNCAxMzcuM2EzMSAzMSAwIDAgMSAuOS0zMS44bDU3LjMtOTAuMUEzMiAzMiAwIDAgMSA5MC42IDAgMzIgMzIgMCAwIDEgMTE4IDE3YTMxIDMxIDAgMCAxLTEuOCAzMS43bC01Ny4zIDkwYTMyIDMyIDAgMCAxLTI3IDE0LjgiLz48cGF0aCBmaWxsPSIjZmMwIiBkPSJNMTMwLjMgMTUzLjVhMzIgMzIgMCAwIDEtMjcuOS0xNi4xIDMxIDMxIDAgMCAxIDEtMzEuOGw1Ny4yLTg5LjlBMzIgMzIgMCAwIDEgMTg4LjkgMGEzMiAzMiAwIDAgMSAyNy42IDE3IDMxIDMxIDAgMCAxLTIgMzJsLTU3LjMgODkuOGEzMiAzMiAwIDAgMS0yNyAxNC43Ii8+PGVsbGlwc2UgY3g9IjIyNi41IiBjeT0iMTI1LjMiIGZpbGw9IiMwMGNhNzIiIHJ4PSIyOS41IiByeT0iMjguOSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE1NiI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMzEuOCAxNTMuNUEzMiAzMiAwIDAgMSA0IDEzNy4zYTMxIDMxIDAgMCAxIC45LTMxLjhsNTcuMy05MC4xQTMyIDMyIDAgMCAxIDkwLjYgMCAzMiAzMiAwIDAgMSAxMTggMTdhMzEgMzEgMCAwIDEtMS44IDMxLjdsLTU3LjMgOTBhMzIgMzIgMCAwIDEtMjcgMTQuOG05OC40IDBhMzIgMzIgMCAwIDEtMjcuOS0xNi4xIDMxIDMxIDAgMCAxIDEtMzEuOGw1Ny4yLTg5LjlBMzIgMzIgMCAwIDEgMTg4LjkgMGEzMiAzMiAwIDAgMSAyNy42IDE3IDMxIDMxIDAgMCAxLTIgMzJsLTU3LjMgODkuOGEzMiAzMiAwIDAgMS0yNyAxNC43Ii8+PGVsbGlwc2UgY3g9IjIyNi41IiBjeT0iMTI1LjMiIGZpbGw9ImN1cnJlbnRDb2xvciIgcng9IjI5LjUiIHJ5PSIyOC45Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type MondayLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Monday, brand colour #F62B54. */
export function MondayLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Monday", style, ...props }: MondayLogoProps) {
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

export default MondayLogo;
