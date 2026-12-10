// Gleam logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2YzNmEyMiIgZD0iTTI1NiA3NC45ODF2MTA2LjAzOGwtMy40MTcuMzMzLTEyMy4zNjctNTEuODIyTDEyOCAxMjh6Ii8+PHBhdGggZmlsbD0iI2YzODUyZiIgZD0iTTI1NiAxODEuMDE5IDE4MS4wMTkgMjU2bC0xLjE0NS0uODgxLTUyLjMwOS0xMjMuNjA5TDEyOCAxMjh6Ii8+PHBhdGggZmlsbD0iI2YyYzMyZSIgZD0ibTEyOCAxMjgtMi44MjggMS45NDMtNTAuNjM2IDEyMy44OTguNDQ1IDIuMTU5aDEwNi4wMzh6Ii8+PHBhdGggZmlsbD0iI2NiZGMzOCIgZD0ibTAgMTgxLjAxOSAzLjE3NC0yLjQ2OCAxMjEuOTk4LTUxLjAwMkwxMjggMTI4IDc0Ljk4MSAyNTZ6Ii8+PHBhdGggZmlsbD0iI2I1ZDY2ZCIgZD0ibTAgNzQuOTgxIDMuMTc0LS4yMTUgMTIzLjA3MSA1MC40NzNMMTI4IDEyOCAwIDE4MS4wMTl6Ii8+PHBhdGggZmlsbD0iIzY5YzVlNSIgZD0iTTc0Ljk4MSAwIDAgNzQuOTgxIDEyOCAxMjhsLjIyNS0zLjI1Nkw4MC40OTYgMy4wMjZ6Ii8+PHBhdGggZmlsbD0iIzZkOWZkNSIgZD0iTTc0Ljk4MSAwaDEwNi4wMzhMMTI4IDEyOHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMjU2IDc0Ljk4MXYxMDYuMDM4bC0zLjQxNy4zMzMtMTIzLjM2Ny01MS44MjJMMTI4IDEyOHoiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0yNTYgMTgxLjAxOSAxODEuMDE5IDI1NmwtMS4xNDUtLjg4MS01Mi4zMDktMTIzLjYwOUwxMjggMTI4eiIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0ibTEyOCAxMjgtMi44MjggMS45NDMtNTAuNjM2IDEyMy44OTguNDQ1IDIuMTU5aDEwNi4wMzh6Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJtMCAxODEuMDE5IDMuMTc0LTIuNDY4IDEyMS45OTgtNTEuMDAyTDEyOCAxMjggNzQuOTgxIDI1NnoiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Im0wIDc0Ljk4MSAzLjE3NC0uMjE1IDEyMy4wNzEgNTAuNDczTDEyOCAxMjggMCAxODEuMDE5eiIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTc0Ljk4MSAwIDAgNzQuOTgxIDEyOCAxMjhsLjIyNS0zLjI1Nkw4MC40OTYgMy4wMjZ6Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNNzQuOTgxIDBoMTA2LjAzOEwxMjggMTI4eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type GleamLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Gleam, brand colour #F36A22. */
export function GleamLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Gleam", style, ...props }: GleamLogoProps) {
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

export default GleamLogo;
