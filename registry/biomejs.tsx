// Biome logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyMiI+PHRpdGxlPmJpb21lPC90aXRsZT48cGF0aCBmaWxsPSIjNjBhNWZhIiBkPSJNMTI4IDAgNzEgOTguOGMyMS42LTYuNyA0NC45LTcuNyA2Ny41LTIuNGwxOS4yIDQuNi0xOC4xIDc2LjgtMTkuMy00LjVhNTAgNTAgMCAwIDAtNDIuMiA5LjRBNTAgNTAgMCAwIDAgNjQgMjAwbC0xNy44LTguNmE3MCA3MCAwIDAgMSAxOS41LTI0LjIgNzAgNzAgMCAwIDEgNTktMTMuMmw5LTM4LjNhMTA5IDEwOSAwIDAgMC05Mi41IDIwLjZBMTA5IDEwOSAwIDAgMCAwIDIyMS43aDI1NnoiLz48L3N2Zz4K";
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
