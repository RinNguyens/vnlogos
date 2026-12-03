// Figma logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDM4NCI+PHBhdGggZmlsbD0iIzBhY2Y4MyIgZD0iTTY0IDM4NGMzNS4zMjggMCA2NC0yOC42NzIgNjQtNjR2LTY0SDY0Yy0zNS4zMjggMC02NCAyOC42NzItNjQgNjRzMjguNjcyIDY0IDY0IDY0Ii8+PHBhdGggZmlsbD0iI2EyNTlmZiIgZD0iTTAgMTkyYzAtMzUuMzI4IDI4LjY3Mi02NCA2NC02NGg2NHYxMjhINjRjLTM1LjMyOCAwLTY0LTI4LjY3Mi02NC02NCIvPjxwYXRoIGZpbGw9IiNmMjRlMWUiIGQ9Ik0wIDY0QzAgMjguNjcyIDI4LjY3MiAwIDY0IDBoNjR2MTI4SDY0QzI4LjY3MiAxMjggMCA5OS4zMjggMCA2NCIvPjxwYXRoIGZpbGw9IiNmZjcyNjIiIGQ9Ik0xMjggMGg2NGMzNS4zMjggMCA2NCAyOC42NzIgNjQgNjRzLTI4LjY3MiA2NC02NCA2NGgtNjR6Ii8+PHBhdGggZmlsbD0iIzFhYmNmZSIgZD0iTTI1NiAxOTJjMCAzNS4zMjgtMjguNjcyIDY0LTY0IDY0cy02NC0yOC42NzItNjQtNjQgMjguNjcyLTY0IDY0LTY0IDY0IDI4LjY3MiA2NCA2NCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTUuODUyIDguOTgxaC00LjU4OFYwaDQuNTg4YzIuNDc2IDAgNC40OSAyLjAxNCA0LjQ5IDQuNDlzLTIuMDE0IDQuNDkxLTQuNDkgNC40OTFNMTIuNzM1IDcuNTFoMy4xMTdjMS42NjUgMCAzLjAxOS0xLjM1NSAzLjAxOS0zLjAxOXMtMS4zNTUtMy4wMTktMy4wMTktMy4wMTloLTMuMTE3em0wIDEuNDcxSDguMTQ4Yy0yLjQ3NiAwLTQuNDktMi4wMTQtNC40OS00LjQ5UzUuNjcyIDAgOC4xNDggMGg0LjU4OHY4Ljk4MXptLTQuNTg3LTcuNTFjLTEuNjY1IDAtMy4wMTkgMS4zNTUtMy4wMTkgMy4wMTlzMS4zNTQgMy4wMiAzLjAxOSAzLjAyaDMuMTE3VjEuNDcxem00LjU4NyAxNS4wMTlIOC4xNDhjLTIuNDc2IDAtNC40OS0yLjAxNC00LjQ5LTQuNDlzMi4wMTQtNC40OSA0LjQ5LTQuNDloNC41ODh2OC45OHpNOC4xNDggOC45ODFjLTEuNjY1IDAtMy4wMTkgMS4zNTUtMy4wMTkgMy4wMTlzMS4zNTUgMy4wMTkgMy4wMTkgMy4wMTloMy4xMTdWOC45ODF6TTguMTcyIDI0Yy0yLjQ4OSAwLTQuNTE1LTIuMDE0LTQuNTE1LTQuNDlzMi4wMTQtNC40OSA0LjQ5LTQuNDloNC41ODh2NC40NDFjMCAyLjUwMy0yLjA0NyA0LjUzOS00LjU2MyA0LjUzOW0tLjAyNC03LjUxYTMuMDIzIDMuMDIzIDAgMCAwLTMuMDE5IDMuMDE5YzAgMS42NjUgMS4zNjUgMy4wMTkgMy4wNDQgMy4wMTkgMS43MDUgMCAzLjA5My0xLjM3NiAzLjA5My0zLjA2OHYtMi45N3ptNy43MDQgMGgtLjA5OGMtMi40NzYgMC00LjQ5LTIuMDE0LTQuNDktNC40OXMyLjAxNC00LjQ5IDQuNDktNC40OWguMDk4YzIuNDc2IDAgNC40OSAyLjAxNCA0LjQ5IDQuNDlzLTIuMDE0IDQuNDktNC40OSA0LjQ5bS0uMDk3LTcuNTA5Yy0xLjY2NSAwLTMuMDE5IDEuMzU1LTMuMDE5IDMuMDE5czEuMzU1IDMuMDE5IDMuMDE5IDMuMDE5aC4wOThjMS42NjUgMCAzLjAxOS0xLjM1NSAzLjAxOS0zLjAxOXMtMS4zNTUtMy4wMTktMy4wMTktMy4wMTl6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type FigmaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Figma, brand colour #F24E1E. */
export function FigmaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Figma", style, ...props }: FigmaLogoProps) {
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

export default FigmaLogo;
