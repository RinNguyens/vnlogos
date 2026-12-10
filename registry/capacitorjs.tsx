// Capacitor logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iIzUzYjlmZiIgZD0iTTM5Ljg2MyA1NC4xMTUuMzEgOTMuNzE2bDYwLjk5NSA2MS4xNzlMMCAyMTYuMzg1bDM5LjQyOCAzOS42MiA2MS40My02MS41MDggNjEuMDk3IDYxLjA2OCAzOS41NTItMzkuNjAyeiIvPjxwYXRoIGZpbGw9IiMxMTllZmYiIGQ9Im0xNDAuNTE3IDE1NC44OTYtMzkuNjU4IDM5LjYwMSA2MS4wOTcgNjEuMDY5IDM5LjU1Mi0zOS42MDJ6Ii8+PHBhdGggZmlsbC1vcGFjaXR5PSIuMiIgZD0ibTE0MC41MTcgMTU0Ljg5Ni0zOS42NTggMzkuNjAxIDE1LjI2NyAxNS4xODJ6Ii8+PHBhdGggZmlsbD0iIzUzYjlmZiIgZD0iTTE5NC41NyAxMDAuOTg1IDI1NiAzOS40NzggMjE2LjQzIDBsLTYxLjQxIDYxLjM4NEw5My45MTcuMzEgNTQuMzY1IDM5LjkxMyAyMTYuMDEgMjAxLjc2MWwzOS41NTItMzkuNjAyeiIvPjxwYXRoIGZpbGw9IiMxMTllZmYiIGQ9Im0xMTUuMzYgMTAwLjk4NyAzOS42NTktMzkuNjAyTDkzLjkxNy4zMTMgNTQuMzY1IDM5LjkxNHoiLz48cGF0aCBmaWxsLW9wYWNpdHk9Ii4yIiBkPSJtMTE1LjM1OSAxMDAuOTg1IDM5LjY1OS0zOS42MDEtMTUuMjctMTUuMTg2eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iIzUzYjlmZiIgZD0iTTM5Ljg2MyA1NC4xMTUuMzEgOTMuNzE2bDYwLjk5NSA2MS4xNzlMMCAyMTYuMzg1bDM5LjQyOCAzOS42MiA2MS40My02MS41MDggNjEuMDk3IDYxLjA2OCAzOS41NTItMzkuNjAyeiIvPjxwYXRoIGZpbGw9IiMxMTllZmYiIGQ9Im0xNDAuNTE3IDE1NC44OTYtMzkuNjU4IDM5LjYwMSA2MS4wOTcgNjEuMDY5IDM5LjU1Mi0zOS42MDJ6Ii8+PHBhdGggZmlsbC1vcGFjaXR5PSIuMiIgZD0ibTE0MC41MTcgMTU0Ljg5Ni0zOS42NTggMzkuNjAxIDE1LjI2NyAxNS4xODJ6Ii8+PHBhdGggZmlsbD0iIzUzYjlmZiIgZD0iTTE5NC41NyAxMDAuOTg1IDI1NiAzOS40NzggMjE2LjQzIDBsLTYxLjQxIDYxLjM4NEw5My45MTcuMzEgNTQuMzY1IDM5LjkxMyAyMTYuMDEgMjAxLjc2MWwzOS41NTItMzkuNjAyeiIvPjxwYXRoIGZpbGw9IiMxMTllZmYiIGQ9Im0xMTUuMzYgMTAwLjk4NyAzOS42NTktMzkuNjAyTDkzLjkxNy4zMTMgNTQuMzY1IDM5LjkxNHoiLz48cGF0aCBmaWxsLW9wYWNpdHk9Ii4yIiBkPSJtMTE1LjM1OSAxMDAuOTg1IDM5LjY1OS0zOS42MDEtMTUuMjctMTUuMTg2eiIvPjwvc3ZnPgo=";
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
