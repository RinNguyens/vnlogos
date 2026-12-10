// TIDAL logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE3MSI+PHRpdGxlPlRpZGFsPC90aXRsZT48cGF0aCBmaWxsPSIjMGEwYjA5IiBkPSJtMTI4LjAwNCA4NS4zMzkgNDIuNjY0IDQyLjY3LTQyLjY2NCA0Mi42NjctNDIuNjY5LTQyLjY2N3pNNDIuNjY3LjAwMiA4NS4zMzUgNDIuNjcgNDIuNjY3IDg1LjM0IDAgNDIuNjd6bTE3MC42NjYgMEwyNTYgNDIuNjdsLTQyLjY2NyA0Mi42Ny00Mi42NjYtNDIuNjctNDIuNjYzIDQyLjY2OS00Mi42NjktNDIuNjdMMTI4LjAwNCAwbDQyLjY2MyA0Mi42NjV6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE3MSI+PHRpdGxlPlRpZGFsPC90aXRsZT48cGF0aCBmaWxsPSIjZmZmZmZmIiBkPSJtMTI4LjAwNCA4NS4zMzkgNDIuNjY0IDQyLjY3LTQyLjY2NCA0Mi42NjctNDIuNjY5LTQyLjY2N3pNNDIuNjY3LjAwMiA4NS4zMzUgNDIuNjcgNDIuNjY3IDg1LjM0IDAgNDIuNjd6bTE3MC42NjYgMEwyNTYgNDIuNjdsLTQyLjY2NyA0Mi42Ny00Mi42NjYtNDIuNjctNDIuNjYzIDQyLjY2OS00Mi42NjktNDIuNjdMMTI4LjAwNCAwbDQyLjY2MyA0Mi42NjV6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuMDEyIDMuOTkyIDguMDA4IDcuOTk2IDQuMDA0IDMuOTkyIDAgNy45OTYgNC4wMDQgMTJsNC4wMDQtNC4wMDRMMTIuMDEyIDEybC00LjAwNCA0LjAwNCA0LjAwNCA0LjAwNCA0LjAwNC00LjAwNEwxMi4wMTIgMTJsNC4wMDQtNC4wMDR6bTQuMDMgNC4wMDQgMy45NzktMy45NzlMMjQgNy45OTZsLTMuOTc5IDMuOTc5eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type TidalLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** TIDAL, brand colour #000000. */
export function TidalLogo({ size = 48, variant = "icon", color = "currentColor", alt = "TIDAL", style, ...props }: TidalLogoProps) {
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

export default TidalLogo;
