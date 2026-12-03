// Lexical logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI0MyI+PHRpdGxlPmxleGljYWw8L3RpdGxlPjxwYXRoIGZpbGw9IiM3NmI2ZmYiIGQ9Ik00My4zOSA3NS45MzJoNDcuNzI5djIxLjY5NWgtNDcuNzN6Ii8+PHBhdGggZD0iTTEwMS45NjYgNzUuOTMyaDQ3LjcyOXYyMS42OTVoLTQ3LjcyOXoiLz48cGF0aCBmaWxsPSIjNzZiNmZmIiBkPSJNMTYwLjU0MiA3NS45MzJoMTkuNTI2djIxLjY5NWgtMTkuNTI2ek00My4zOSAxMTAuNjQ0aDc4LjEwMnYyMS42OTVINDMuMzl6bTg4Ljk0OSAwaDQ3LjcyOXYyMS42OTVoLTQ3LjcyOXoiLz48cGF0aCBkPSJNNDMuMzkgMTQ1LjM1Nmg0Ny43Mjl2MjEuNjk1aC00Ny43M3oiLz48cGF0aCBmaWxsPSIjNzZiNmZmIiBkPSJNMTAxLjk2NiAxNDUuMzU2aDQ3LjcyOXYyMS42OTVoLTQ3LjcyOXoiLz48cGF0aCBkPSJNMTYwLjU0MiAxNDUuMzU2aDE5LjUyNnYyMS42OTVoLTE5LjUyNnoiLz48cGF0aCBkPSJNMjM2LjQ3NSAwdjIxLjY5NUgyMTIuNjF2MTk5LjU5M2gyMy44NjV2MjEuNjk1SDE2OS4yMnYtMjEuNjk1aDIxLjY5NVYyMS42OTVIMTY5LjIyVjB6bS01Ni40MDcgMzIuNTQydjIxLjY5NUgyMS42OTV2MTM0LjUwOWgxNTguMzczdjIxLjY5NUgwVjMyLjU0MnptNzUuOTMyIDB2MTc3Ljg5OWgtMzIuNTQydi0yMS42OTVoMTAuODQ3VjU0LjIzN2gtMTAuODQ3VjMyLjU0MnoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI0MyI+PHRpdGxlPmxleGljYWw8L3RpdGxlPjxwYXRoIGZpbGw9IiM3NmI2ZmYiIGQ9Ik00My4zOSA3NS45MzJoNDcuNzI5djIxLjY5NWgtNDcuNzN6Ii8+PHBhdGggZD0iTTEwMS45NjYgNzUuOTMyaDQ3LjcyOXYyMS42OTVoLTQ3LjcyOXoiLz48cGF0aCBmaWxsPSIjNzZiNmZmIiBkPSJNMTYwLjU0MiA3NS45MzJoMTkuNTI2djIxLjY5NWgtMTkuNTI2ek00My4zOSAxMTAuNjQ0aDc4LjEwMnYyMS42OTVINDMuMzl6bTg4Ljk0OSAwaDQ3LjcyOXYyMS42OTVoLTQ3LjcyOXoiLz48cGF0aCBkPSJNNDMuMzkgMTQ1LjM1Nmg0Ny43Mjl2MjEuNjk1aC00Ny43M3oiLz48cGF0aCBmaWxsPSIjNzZiNmZmIiBkPSJNMTAxLjk2NiAxNDUuMzU2aDQ3LjcyOXYyMS42OTVoLTQ3LjcyOXoiLz48cGF0aCBkPSJNMTYwLjU0MiAxNDUuMzU2aDE5LjUyNnYyMS42OTVoLTE5LjUyNnoiLz48cGF0aCBkPSJNMjM2LjQ3NSAwdjIxLjY5NUgyMTIuNjF2MTk5LjU5M2gyMy44NjV2MjEuNjk1SDE2OS4yMnYtMjEuNjk1aDIxLjY5NVYyMS42OTVIMTY5LjIyVjB6bS01Ni40MDcgMzIuNTQydjIxLjY5NUgyMS42OTV2MTM0LjUwOWgxNTguMzczdjIxLjY5NUgwVjMyLjU0MnptNzUuOTMyIDB2MTc3Ljg5OWgtMzIuNTQydi0yMS42OTVoMTAuODQ3VjU0LjIzN2gtMTAuODQ3VjMyLjU0MnoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyBmaWxsPSJjdXJyZW50Q29sb3IiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgcHJlc2VydmVBc3BlY3RSYXRpbz0ieE1pZFlNaWQiIHZpZXdCb3g9IjAgMCAyNTYgMjQzIj48dGl0bGU+bGV4aWNhbDwvdGl0bGU+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNNDMuMzkgNzUuOTMyaDQ3LjcyOXYyMS42OTVoLTQ3LjczeiIvPjxwYXRoIGQ9Ik0xMDEuOTY2IDc1LjkzMmg0Ny43Mjl2MjEuNjk1aC00Ny43Mjl6Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTYwLjU0MiA3NS45MzJoMTkuNTI2djIxLjY5NWgtMTkuNTI2ek00My4zOSAxMTAuNjQ0aDc4LjEwMnYyMS42OTVINDMuMzl6bTg4Ljk0OSAwaDQ3LjcyOXYyMS42OTVoLTQ3LjcyOXoiLz48cGF0aCBkPSJNNDMuMzkgMTQ1LjM1Nmg0Ny43Mjl2MjEuNjk1aC00Ny43M3oiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0xMDEuOTY2IDE0NS4zNTZoNDcuNzI5djIxLjY5NWgtNDcuNzI5eiIvPjxwYXRoIGQ9Ik0xNjAuNTQyIDE0NS4zNTZoMTkuNTI2djIxLjY5NWgtMTkuNTI2eiIvPjxwYXRoIGQ9Ik0yMzYuNDc1IDB2MjEuNjk1SDIxMi42MXYxOTkuNTkzaDIzLjg2NXYyMS42OTVIMTY5LjIydi0yMS42OTVoMjEuNjk1VjIxLjY5NUgxNjkuMjJWMHptLTU2LjQwNyAzMi41NDJ2MjEuNjk1SDIxLjY5NXYxMzQuNTA5aDE1OC4zNzN2MjEuNjk1SDBWMzIuNTQyem03NS45MzIgMHYxNzcuODk5aC0zMi41NDJ2LTIxLjY5NWgxMC44NDdWNTQuMjM3aC0xMC44NDdWMzIuNTQyeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type LexicalLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Lexical, brand colour #76B6FF. */
export function LexicalLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Lexical", style, ...props }: LexicalLogoProps) {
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

export default LexicalLogo;
