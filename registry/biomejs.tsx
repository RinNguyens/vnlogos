// Biome logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyMiI+PHRpdGxlPmJpb21lPC90aXRsZT48cGF0aCBmaWxsPSIjNjBhNWZhIiBkPSJNMTI3Ljk5OSAwIDcwLjk3OCA5OC43NThjMjEuNjM1LTYuNjcgNDQuOTExLTcuNjU5IDY3LjQ3NC0yLjMzN2wxOS4yNyA0LjU0OS0xOC4xMyA3Ni44NzgtMTkuMjk4LTQuNTQ4Yy0xNC44MjUtMy40OTctMzAuMjc4LS4wMzItNDIuMjMgOS40MTZBNDkuNyA0OS43IDAgMCAwIDY0LjE1IDIwMC4wNGwtMTcuODM4LTguNjNhNjkuNiA2OS42IDAgMCAxIDE5LjQ0NC0yNC4yMzEgNjkuNDUgNjkuNDUgMCAwIDEgNTkuMS0xMy4xNmw5LjAzNy0zOC4zMTVhMTA4Ljk0IDEwOC45NCAwIDAgMC05Mi41NzcgMjAuNjEyQzE1LjIzNCAxNTYuOTU4IDAgMTg4LjQyNiAwIDIyMS42ODZsMjU2IC4wMDh6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMTIgMS42MDgtNS4zNDYgOS4yNTlhMTIuMDcgMTIuMDcgMCAwIDEgNi4zMjYtLjIxOWwxLjgwNy40MjYtMS43IDcuMjA4LTEuODA5LS40MjdjLTIuMjI0LS41MjQtNC4zNjEuNjQ0LTUuMjY0IDIuNTA3bC0xLjY3Mi0uODA5YzEuMjc2LTIuNjM2IDQuMjg0LTQuMjMyIDcuMzY0LTMuNTA1bC44NDctMy41OTJBMTAuMjEgMTAuMjEgMCAwIDAgMCAyMi4zOTJoMjR6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type BiomejsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Biome, brand colour #60A5FA. */
export function BiomejsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Biome", style, ...props }: BiomejsLogoProps) {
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

export default BiomejsLogo;
