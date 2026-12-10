// Microsoft Windows logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPldpbmRvd3M8L3RpdGxlPjxwYXRoIGZpbGw9IiMwMDc4ZDQiIGQ9Ik0wIDBoMTIxLjMyOXYxMjEuMzI5SDB6bTEzNC42NzEgMEgyNTZ2MTIxLjMyOUgxMzQuNjcxek0wIDEzNC42NzFoMTIxLjMyOVYyNTZIMHptMTM0LjY3MSAwSDI1NlYyNTZIMTM0LjY3MXoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPldpbmRvd3M8L3RpdGxlPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTAgMGgxMjEuMzI5djEyMS4zMjlIMHptMTM0LjY3MSAwSDI1NnYxMjEuMzI5SDEzNC42NzF6TTAgMTM0LjY3MWgxMjEuMzI5VjI1Nkgwem0xMzQuNjcxIDBIMjU2VjI1NkgxMzQuNjcxeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type MicrosoftWindowsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Microsoft Windows, brand colour #0078D4. */
export function MicrosoftWindowsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Microsoft Windows", style, ...props }: MicrosoftWindowsLogoProps) {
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

export default MicrosoftWindowsLogo;
