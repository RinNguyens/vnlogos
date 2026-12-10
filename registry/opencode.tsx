// OpenCode logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMyMSI+PHRpdGxlPk9wZW5Db2RlPC90aXRsZT48cGF0aCBmaWxsPSIjY2ZjZWNkIiBkPSJNMTkxLjk4NSAyNTYuMjg3SDYzLjk4M1YxMjguMTQ0aDEyOC4wMDJ6Ii8+PHBhdGggZmlsbD0iIzIxMWUxZSIgZD0iTTE5Mi4wMDEgNjQuMDcySDYzLjk5OXYxOTIuMjE0aDEyOC4wMDJ6TTI1NiAzMjAuMzU3SDBWMGgyNTZ6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMyMSI+PHRpdGxlPk9wZW5Db2RlPC90aXRsZT48cGF0aCBmaWxsPSIjY2ZjZWNkIiBkPSJNMTkxLjk4NSAyNTYuMjg3SDYzLjk4M1YxMjguMTQ0aDEyOC4wMDJ6Ii8+PHBhdGggZmlsbD0iI2ZmZmZmZiIgZD0iTTE5Mi4wMDEgNjQuMDcySDYzLjk5OXYxOTIuMjE0aDEyOC4wMDJ6TTI1NiAzMjAuMzU3SDBWMGgyNTZ6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjIgMjRIMlYwaDIwek0xNyA0LjhIN3YxNC40aDEweiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type OpencodeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** OpenCode, brand colour #000000. */
export function OpencodeLogo({ size = 48, variant = "icon", color = "currentColor", alt = "OpenCode", style, ...props }: OpencodeLogoProps) {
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

export default OpencodeLogo;
