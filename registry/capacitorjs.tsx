// Capacitor logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iIzUzYjlmZiIgZD0iTTM5LjkgNTQuMS4zIDkzLjdsNjEgNjEuMkwwIDIxNi40IDM5LjQgMjU2bDYxLjUtNjEuNSA2MSA2MSAzOS42LTM5LjV6Ii8+PHBhdGggZmlsbD0iIzExOWVmZiIgZD0iTTE0MC41IDE1NC45IDEwMSAxOTQuNWw2MSA2MSAzOS42LTM5LjV6Ii8+PHBhdGggZmlsbC1vcGFjaXR5PSIuMiIgZD0iTTE0MC41IDE1NC45IDEwMSAxOTQuNWwxNS4yIDE1LjJ6Ii8+PHBhdGggZmlsbD0iIzUzYjlmZiIgZD0iTTE5NC42IDEwMSAyNTYgMzkuNSAyMTYuNCAwIDE1NSA2MS40IDk0IC40IDU0LjMgMzkuOGwxNjEuNyAxNjIgMzkuNi0zOS42eiIvPjxwYXRoIGZpbGw9IiMxMTllZmYiIGQ9Ik0xMTUuNCAxMDEgMTU1IDYxLjQgOTQgLjQgNTQuMyAzOS44eiIvPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjIiIGQ9Ik0xMTUuNCAxMDEgMTU1IDYxLjRsLTE1LjMtMTUuMnoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iIzUzYjlmZiIgZD0iTTM5LjkgNTQuMS4zIDkzLjdsNjEgNjEuMkwwIDIxNi40IDM5LjQgMjU2bDYxLjUtNjEuNSA2MSA2MSAzOS42LTM5LjV6Ii8+PHBhdGggZmlsbD0iIzExOWVmZiIgZD0iTTE0MC41IDE1NC45IDEwMSAxOTQuNWw2MSA2MSAzOS42LTM5LjV6Ii8+PHBhdGggZmlsbC1vcGFjaXR5PSIuMiIgZD0iTTE0MC41IDE1NC45IDEwMSAxOTQuNWwxNS4yIDE1LjJ6Ii8+PHBhdGggZmlsbD0iIzUzYjlmZiIgZD0iTTE5NC42IDEwMSAyNTYgMzkuNSAyMTYuNCAwIDE1NSA2MS40IDk0IC40IDU0LjMgMzkuOGwxNjEuNyAxNjIgMzkuNi0zOS42eiIvPjxwYXRoIGZpbGw9IiMxMTllZmYiIGQ9Ik0xMTUuNCAxMDEgMTU1IDYxLjQgOTQgLjQgNTQuMyAzOS44eiIvPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjIiIGQ9Ik0xMTUuNCAxMDEgMTU1IDYxLjRsLTE1LjMtMTUuMnoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMjQgMy43LTUuNzY2IDUuNzY2IDUuNzI1IDUuNzM2LTMuNzEzIDMuNzEyTDUuMDczIDMuNzQyIDguNzg2LjAzbDUuNzM2IDUuNzI2TDIwLjI4NCAwek0uMDI5IDguNzg1bDMuNzEzLTMuNzEzIDE1LjE3MyAxNS4xNzMtMy43MTMgMy43MTQtNS43MzItNS43MjZMMy43IDI0IDAgMjAuMjg1bDUuNzU0LTUuNzY0eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type CapacitorjsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Capacitor, brand colour #119EFF. */
export function CapacitorjsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Capacitor", style, ...props }: CapacitorjsLogoProps) {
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

export default CapacitorjsLogo;
