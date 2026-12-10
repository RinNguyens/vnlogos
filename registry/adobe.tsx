// Adobe logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyNyI+PHRpdGxlPkFkb2JlPC90aXRsZT48cGF0aCBmaWxsPSIjZmEwZjAwIiBkPSJtMTI4LjAyNCA4My41MjcgNjAuMjg4IDE0My4wNDJoLTM5LjUxM2wtMTguMDM4LTQ1LjU1NEg4Ni42NDJ6TTI1NiAwdjIyNi41NEwxNjEuMzUzIDB6TTk0LjY4NCAwIDAgMjI2LjU0VjB6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyNyI+PHRpdGxlPkFkb2JlPC90aXRsZT48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Im0xMjguMDI0IDgzLjUyNyA2MC4yODggMTQzLjA0MmgtMzkuNTEzbC0xOC4wMzgtNDUuNTU0SDg2LjY0MnpNMjU2IDB2MjI2LjU0TDE2MS4zNTMgMHpNOTQuNjg0IDAgMCAyMjYuNTRWMHoiLz48L3N2Zz4K\") center / contain no-repeat";

export type AdobeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Adobe, brand colour #FA0F00. */
export function AdobeLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Adobe", style, ...props }: AdobeLogoProps) {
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

export default AdobeLogo;
