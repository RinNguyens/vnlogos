// Bluesky logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyNiI+PHRpdGxlPkJsdWVza3k8L3RpdGxlPjxwYXRoIGZpbGw9IiMxMTg1ZmUiIGQ9Ik01NS41IDE1LjJjMjkuMyAyMiA2MSA2Ni43IDcyLjUgOTAuNyAxMS42LTI0IDQzLjItNjguNyA3Mi41LTkwLjdDMjIxLjctLjggMjU2LTEzIDI1NiAyNi4yYzAgNy43LTQuNSA2NS42LTcuMSA3NS05LjEgMzIuNi00Mi40IDQxLTcyIDM2IDUxLjcgOC43IDY0LjkgMzggMzYuNCA2Ny4xLTU0IDU1LjQtNzcuNi0xMy45LTgzLjctMzEuNy0xLTMuMi0xLjYtNC43LTEuNi0zLjQgMC0xLjMtLjUuMi0xLjYgMy40LTYgMTcuOC0yOS43IDg3LjEtODMuNyAzMS43LTI4LjUtMjkuMi0xNS4zLTU4LjQgMzYuNS02Ny4yLTI5LjcgNS02My0zLjMtNzItMzZDNC40IDkxLjkgMCAzNCAwIDI2LjIgMC0xMyAzNC4zLS43IDU1LjUgMTUuMSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNS4yIDIuODZjMi43NSAyLjA2IDUuNzEgNi4yNSA2LjggOC41IDEuMDktMi4yNSA0LjA1LTYuNDQgNi44LTguNUMyMC43OCAxLjM2IDI0IC4yIDI0IDMuODhjMCAuNzQtLjQyIDYuMTYtLjY3IDcuMDQtLjg1IDMuMDYtMy45NyAzLjg0LTYuNzUgMy4zNyA0Ljg1LjgzIDYuMDkgMy41NiAzLjQyIDYuMy01LjA3IDUuMi03LjI4LTEuMy03Ljg1LTIuOTctLjEtLjMtLjE1LS40NS0uMTUtLjMzIDAtLjEyLS4wNS4wMi0uMTUuMzMtLjU3IDEuNjYtMi43OSA4LjE2LTcuODUgMi45Ny0yLjY3LTIuNzQtMS40My01LjQ3IDMuNDItNi4zLTIuNzguNDctNS45LS4zLTYuNzUtMy4zN0MuNDIgMTAuMDQgMCA0LjYyIDAgMy44OCAwIC4yMSAzLjIyIDEuMzcgNS4yIDIuODYiLz48L3N2Zz4K\") center / contain no-repeat";

export type BlueskyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Bluesky, brand colour #1185FE. */
export function BlueskyLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Bluesky", style, ...props }: BlueskyLogoProps) {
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

export default BlueskyLogo;
