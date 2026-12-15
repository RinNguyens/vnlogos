// Microsoft OneDrive logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE2NSI+PHRpdGxlPk9uZURyaXZlPC90aXRsZT48cGF0aCBmaWxsPSIjMDM2NGI4IiBkPSJNMTU0LjcgMTEwLjcgMjA3LjUgNjBhODAgODAgMCAwIDAtOTcuNC01Ny42IDgwIDgwIDAgMCAwLTQ3IDMzLjVjLjkgMCA5MS42IDc0LjcgOTEuNiA3NC43Ii8+PHBhdGggZmlsbD0iIzAwNzhkNCIgZD0iTTk3LjYgNDUuNkE2NCA2NCAwIDAgMCA2NCAzNmgtLjhBNjQgNjQgMCAwIDAgMCAxMDAuOGE2NCA2NCAwIDAgMCAxMS41IDM1LjhsNzkuMi0xMCA2MC43LTQ4Ljl6Ii8+PHBhdGggZmlsbD0iIzE0OTBkZiIgZD0iTTIwNy41IDYwLjFIMjA0YTUyIDUyIDAgMCAwLTIwLjYgNC4ybC0zMiAxMy40IDM1LjMgNDMuNiA2MyAxNS40YTUyIDUyIDAgMCAwLTIxLTcwLjUgNTIgNTIgMCAwIDAtMjEuMi02Ii8+PHBhdGggZmlsbD0iIzI4YThlYSIgZD0iTTExLjUgMTM2LjZBNjQgNjQgMCAwIDAgNjQgMTY0aDE0MGE1MiA1MiAwIDAgMCA0NS44LTI3LjNsLTk4LjQtNTl6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE2NSI+PHRpdGxlPk9uZURyaXZlPC90aXRsZT48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0xNTQuNyAxMTAuNyAyMDcuNSA2MGE4MCA4MCAwIDAgMC05Ny40LTU3LjYgODAgODAgMCAwIDAtNDcgMzMuNWMuOSAwIDkxLjYgNzQuNyA5MS42IDc0LjciLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik05Ny42IDQ1LjZBNjQgNjQgMCAwIDAgNjQgMzZoLS44QTY0IDY0IDAgMCAwIDAgMTAwLjhhNjQgNjQgMCAwIDAgMTEuNSAzNS44bDc5LjItMTAgNjAuNy00OC45em0xMDkuOSAxNC41SDIwNGE1MiA1MiAwIDAgMC0yMC42IDQuMmwtMzIgMTMuNCAzNS4zIDQzLjYgNjMgMTUuNGE1MiA1MiAwIDAgMC0yMS03MC41IDUyIDUyIDAgMCAwLTIxLjItNiIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTExLjUgMTM2LjZBNjQgNjQgMCAwIDAgNjQgMTY0aDE0MGE1MiA1MiAwIDAgMCA0NS44LTI3LjNsLTk4LjQtNTl6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type MicrosoftOnedriveLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Microsoft OneDrive, brand colour #0364B8. */
export function MicrosoftOnedriveLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Microsoft OneDrive", style, ...props }: MicrosoftOnedriveLogoProps) {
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

export default MicrosoftOnedriveLogo;
