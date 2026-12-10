// New Relic logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5NiI+PHRpdGxlPk5ldyBSZWxpYzwvdGl0bGU+PHBhdGggZmlsbD0iIzAwYWM2OSIgZD0iTTIwNi43NDUgMTAyLjMyMnY5MC45NDJMMTI4IDIzOC43NDR2NTYuODQybDEyOC03My44OTJWNzMuODkyeiIvPjxwYXRoIGZpbGw9IiMxY2U3ODMiIGQ9Im0xMjggNTYuODYgNzguNzQ1IDQ1LjQ2MkwyNTYgNzMuODkyIDEyOCAwIDAgNzMuODkybDQ5LjIzNiAyOC40M3oiLz48cGF0aCBmaWxsPSIjMWQyNTJjIiBkPSJNNzguNzY0IDE3Ni4yMzJ2OTAuOTQzTDEyOCAyOTUuNTg2VjE0Ny44MDJMMCA3My44OTJ2NTYuODZ6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5NiI+PHRpdGxlPk5ldyBSZWxpYzwvdGl0bGU+PHBhdGggZmlsbD0iIzAwYWM2OSIgZD0iTTIwNi43NDUgMTAyLjMyMnY5MC45NDJMMTI4IDIzOC43NDR2NTYuODQybDEyOC03My44OTJWNzMuODkyeiIvPjxwYXRoIGZpbGw9IiMxY2U3ODMiIGQ9Im0xMjggNTYuODYgNzguNzQ1IDQ1LjQ2MkwyNTYgNzMuODkyIDEyOCAwIDAgNzMuODkybDQ5LjIzNiAyOC40M3oiLz48cGF0aCBmaWxsPSIjZmZmZmZmIiBkPSJNNzguNzY0IDE3Ni4yMzJ2OTAuOTQzTDEyOCAyOTUuNTg2VjE0Ny44MDJMMCA3My44OTJ2NTYuODZ6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNOC4wMDIgMTQuMzF2Ny4zODNMMTIgMjRWMTJMMS42MDggNnY0LjYxNlpNMTIgMCAyLjgyMyA1LjI5OGwzLjk5OCAyLjMwOEwxMiA0LjYxNmw2LjM5MyAzLjY5MnY3LjM4NGwtNS4xNzggMi45OVYyMy4zbDkuMTc2LTUuM1Y2WiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type NewRelicLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** New Relic, brand colour #1CE783. */
export function NewRelicLogo({ size = 48, variant = "icon", color = "currentColor", alt = "New Relic", style, ...props }: NewRelicLogoProps) {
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

export default NewRelicLogo;
