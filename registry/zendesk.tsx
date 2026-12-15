// Zendesk logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE5NSI+PHBhdGggZmlsbD0iIzAzMzYzZCIgZD0iTTExOC4zIDUxLjJWMTk0SDB6bTAtNTEuMkE1OS4xIDU5LjEgMCAwIDEgMCAwem0xOS41IDE5NGE1OS4xIDU5LjEgMCAxIDEgMTE4LjIgMHptMC01MS4zVjBIMjU2eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE5NSI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTExOC4zIDUxLjJWMTk0SDB6bTAtNTEuMkE1OS4xIDU5LjEgMCAwIDEgMCAwem0xOS41IDE5NGE1OS4xIDU5LjEgMCAxIDEgMTE4LjIgMHptMC01MS4zVjBIMjU2eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuOTE0IDIuOTA0VjE2LjI5TDI0IDIuOTA1ek0wIDIuOTA2QzAgNS45NjYgMi40ODMgOC40NSA1LjU0MyA4LjQ1czUuNTQyLTIuNDg0IDUuNTQzLTUuNTQ0em0xMS4wODYgNC44MDdMMCAyMS4wOTZoMTEuMDg2em03LjM3IDcuODRhNS41NCA1LjU0IDAgMCAwLTUuNTQyIDUuNTQzSDI0YzAtMy4wNi0yLjQ4LTUuNTQzLTUuNTQzLTUuNTQzeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type ZendeskLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Zendesk, brand colour #03363D. */
export function ZendeskLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Zendesk", style, ...props }: ZendeskLogoProps) {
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

export default ZendeskLogo;
