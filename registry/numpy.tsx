// NumPy logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3NCI+PHBhdGggZmlsbD0iIzRkYWJjZiIgZD0ibTE5MS41NSAxODYuMy4wNiA2MC41MS01My43IDI2Ljh2LTYwLjV6TTI1NiAxNTMuOTR2NjAuNzNsLTQ1LjggMjIuODYtLjA0LTYwLjQ2em0tNjQuNTMtNDguNjYuMDYgNTkuODgtNTMuNjMgMjYuNjV2LTU5Ljl6TTI1NiA3My4ydjU5LjUxbC00NS44NSAyMy4zMS0uMDQtNjB6bS0xMjYuMjYtNy4wNCA0Ny45MyAyNC4yLTQ5LjczIDI0Ljk3LTQ3LjAzLTIzLjYyek02My4wNiAzMi41MWw0NS43MiAyMy4wOC00OC45MyAyNS41NC00Ni45Ni0yMy41OHptMTMwLjcuMzVMMjQzIDU3LjU2bC00NC4wNCAyMi4xMS00OC4wMy0yNC4yM3pNMTI4LjIzIDBsNDQuMzMgMjIuMjMtNDIuNSAyMi42OS00NS42OC0yMy4wNHoiLz48cGF0aCBmaWxsPSIjNGQ3N2NmIiBkPSJtMTE4Ljk0IDEzMS45MS0zNi4xNy0xOC4xOHY3OC42UzM4LjUzIDk4LjIxIDM0LjQzIDg5Ljc1Yy0uNTItMS4wOS0yLjctMi4yOS0zLjI2LTIuNThBNDAzNSA0MDM1IDAgMCAwIDAgNzEuMjN2MTM4Ljg4bDMyLjE1IDE3LjE5di03Mi42czQzLjc3IDg0LjExIDQ0LjIyIDg1LjAzIDQuODQgOS43OSA5LjUzIDEyLjljNi4yNSA0LjE0IDMzLjA1IDIwLjI1IDMzLjA1IDIwLjI1eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTAuMzIgNC44OCA2LjMgMi44NWwtNC40IDIuMiA0LjEyIDIuMDd6bTEuODMuOTIgNC4yIDIuMTNMMTIgMTAuMTIgNy44NyA4LjA1em01LjYyLTIuOTIgNC4zMiAyLjE3LTMuODYgMS45NEwxNCA0Ljg2em0tMS44Ni0uOTNMMTIuMDIgMCA4LjE3IDEuOTJsNC4wMSAyLjAyem0tMy4wNCAxNi43NFYyNGw0LjcxLTIuMzV2LTUuMzF6bTQuNy00LjJWOS4yM2wtNC43IDIuMzR2NS4yNXptNS42Ni0uOTl2NS4zM2wtNC4wMiAydi01LjN6bTAtMS44NlY2LjQybC00LjAzIDJ2NS4yN3ptLTEyLjAyLS4wNy0zLjE4LTEuNnY2LjlsLTQuMjQtOWMtLjA0LS4xLS4yMy0uMi0uMjgtLjIyTC43NyA2LjI1djEyLjE4bDIuODIgMS41di02LjM2bDMuODggNy40NmMuMDQuMDguNDMuODYuODQgMS4xMy41NS4zNiAyLjkgMS43OCAyLjkgMS43OHoiLz48L3N2Zz4K\") center / contain no-repeat";

export type NumpyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** NumPy, brand colour #013243. */
export function NumpyLogo({ size = 48, variant = "icon", color = "currentColor", alt = "NumPy", style, ...props }: NumpyLogoProps) {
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

export default NumpyLogo;
