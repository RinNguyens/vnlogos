// Kotlin logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPktvdGxpbjwvdGl0bGU+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJrb3RsaW4tYSIgeDE9Ijk5Ljk5MSUiIHgyPSIuMDElIiB5MT0iLS4wMTElIiB5Mj0iMTAwLjAxJSI+PHN0b3Agb2Zmc2V0PSIuMzQ0JSIgc3RvcC1jb2xvcj0iI2U0NDg1NyIvPjxzdG9wIG9mZnNldD0iNDYuODklIiBzdG9wLWNvbG9yPSIjYzcxMWUxIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjN2Y1MmZmIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCNrb3RsaW4tYSkiIGQ9Ik0yNTYgMjU2SDBWMGgyNTZMMTI4IDEyNy45NDl6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjQgMjRIMFYwaDI0TDEyIDEyWiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type KotlinLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Kotlin, brand colour #7F52FF. */
export function KotlinLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Kotlin", style, ...props }: KotlinLogoProps) {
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

export default KotlinLogo;
