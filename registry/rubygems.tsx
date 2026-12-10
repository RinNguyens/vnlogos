// RubyGems logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5MyI+PGcgZmlsbD0iI2QzNDIzMSI+PHBhdGggZD0ibTc2Ljc0OCA5Ny40MzQtLjE2My0uMTYzLTM2LjExIDM2LjExIDg3LjY3NCA4Ny41MTIgMzYuMTEtMzUuOTQ4IDUxLjU2NC01MS41NjMtMzYuMTEtMzYuMTF2LS4xNjRINzYuNTg0eiIvPjxwYXRoIGQ9Ik0xMjcuODIzLjk3Ni4xMzUgNzQuMTczdjE0Ni4zOTVsMTI3LjY4OCA3My4xOTcgMTI3LjY4OS03My4xOTdWNzQuMTczem0xMDMuMjkgMjA1LjYwMy0xMDMuMjkgNTkuNTM0LTEwMy4yOS01OS41MzRWODcuODM3bDEwMy4yOS01OS41MzQgMTAzLjI5IDU5LjUzNHoiLz48L2c+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5MyI+PGcgZmlsbD0iI2QzNDIzMSI+PHBhdGggZD0ibTc2Ljc0OCA5Ny40MzQtLjE2My0uMTYzLTM2LjExIDM2LjExIDg3LjY3NCA4Ny41MTIgMzYuMTEtMzUuOTQ4IDUxLjU2NC01MS41NjMtMzYuMTEtMzYuMTF2LS4xNjRINzYuNTg0eiIvPjxwYXRoIGQ9Ik0xMjcuODIzLjk3Ni4xMzUgNzQuMTczdjE0Ni4zOTVsMTI3LjY4OCA3My4xOTcgMTI3LjY4OS03My4xOTdWNzQuMTczem0xMDMuMjkgMjA1LjYwMy0xMDMuMjkgNTkuNTM0LTEwMy4yOS01OS41MzRWODcuODM3bDEwMy4yOS01OS41MzQgMTAzLjI5IDU5LjUzNHoiLz48L2c+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtNy44MSA3LjktMi45NyAyLjk1IDcuMTkgNy4xOCAyLjk2LTIuOTUgNC4yMi00LjIzLTIuOTYtMi45NnYtLjAxSDcuOHpNMTIgMCAxLjUzIDZ2MTJMMTIgMjRsMTAuNDctNlY2em04LjQ3IDE2Ljg1TDEyIDIxLjczbC04LjQ3LTQuODhWNy4xMkwxMiAyLjI0bDguNDcgNC44OHoiLz48L3N2Zz4K\") center / contain no-repeat";

export type RubygemsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** RubyGems, brand colour #E9573F. */
export function RubygemsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "RubyGems", style, ...props }: RubygemsLogoProps) {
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

export default RubygemsLogo;
