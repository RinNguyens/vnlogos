// Vue.js logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyMSI+PHBhdGggZmlsbD0iIzQxYjg4MyIgZD0iTTIwNC44IDBIMjU2TDEyOCAyMjAuOCAwIDBoOTcuOTJMMTI4IDUxLjIgMTU3LjQ0IDB6Ii8+PHBhdGggZmlsbD0iIzQxYjg4MyIgZD0ibTAgMCAxMjggMjIwLjhMMjU2IDBoLTUxLjJMMTI4IDEzMi40OCA1MC41NiAweiIvPjxwYXRoIGZpbGw9IiMzNTQ5NWUiIGQ9Ik01MC41NiAwIDEyOCAxMzMuMTIgMjA0LjggMGgtNDcuMzZMMTI4IDUxLjIgOTcuOTIgMHoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyMSI+PHBhdGggZmlsbD0iIzQxYjg4MyIgZD0iTTIwNC44IDBIMjU2TDEyOCAyMjAuOCAwIDBoOTcuOTJMMTI4IDUxLjIgMTU3LjQ0IDB6Ii8+PHBhdGggZmlsbD0iIzQxYjg4MyIgZD0ibTAgMCAxMjggMjIwLjhMMjU2IDBoLTUxLjJMMTI4IDEzMi40OCA1MC41NiAweiIvPjxwYXRoIGZpbGw9IiM0NjYwN2IiIGQ9Ik01MC41NiAwIDEyOCAxMzMuMTIgMjA0LjggMGgtNDcuMzZMMTI4IDUxLjIgOTcuOTIgMHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyMSI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMjA0LjggMEgyNTZMMTI4IDIyMC44IDAgMGg5Ny45MkwxMjggNTEuMiAxNTcuNDQgMHoiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Im0wIDAgMTI4IDIyMC44TDI1NiAwaC01MS4yTDEyOCAxMzIuNDggNTAuNTYgMHoiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik01MC41NiAwIDEyOCAxMzMuMTIgMjA0LjggMGgtNDcuMzZMMTI4IDUxLjIgOTcuOTIgMHoiLz48L3N2Zz4K\") center / contain no-repeat";

export type VueLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Vue.js, brand colour #41B883. */
export function VueLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Vue.js", style, ...props }: VueLogoProps) {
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

export default VueLogo;
