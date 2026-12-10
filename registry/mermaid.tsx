// Mermaid logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPk1lcm1haWQ8L3RpdGxlPjxwYXRoIGZpbGw9IiNmZjM2NzAiIGQ9Ik0yNTYgNDQuMTlDMjU2IDE5LjggMjM2LjIgMCAyMTEuODEgMEg0NC4xOUMxOS44IDAgMCAxOS44IDAgNDQuMTl2MTY3LjYyQzAgMjM2LjIgMTkuOCAyNTYgNDQuMTkgMjU2aDE2Ny42MmMyNC4zOSAwIDQ0LjE5LTE5LjggNDQuMTktNDQuMTl6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTIxMi44MTggNTguMDY3QzE3NS4yNyA1Ni40NiAxNDAuNzkyIDc5LjU2MyAxMjggMTE0LjljLTEyLjc5Mi0zNS4zMzctNDcuMjctNTguNDQtODQuODE4LTU2LjgzMy0xLjI1IDI5Ljc5NSAxMy4wMDMgNTguMjA5IDM3LjYzNSA3NS4wMmE0Ni40MiA0Ni40MiAwIDAgMSAyMC4xMjQgMzguMzYxdjI2LjU2M2g1NC4xMjN2LTI2LjU2M2E0Ni40MiA0Ni40MiAwIDAgMSAyMC4xMTktMzguMzYxYzI0LjYzOS0xNi44MDUgMzguODk1LTQ1LjIyMyAzNy42MzUtNzUuMDIiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjMuOTkgMi4xMTVBMTIuMjIgMTIuMjIgMCAwIDAgMTIgMTAuMTQ5IDEyLjIyIDEyLjIyIDAgMCAwIC4wMSAyLjExNWExMi4yMyAxMi4yMyAwIDAgMCA1LjMyIDEwLjYwNCA2LjU2IDYuNTYgMCAwIDEgMi44NDUgNS40MjN2My43NTRoNy42NXYtMy43NTRhNi41NiA2LjU2IDAgMCAxIDIuODQ0LTUuNDIzIDEyLjIyIDEyLjIyIDAgMCAwIDUuMzItMTAuNjA0WiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type MermaidLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Mermaid, brand colour #FF3670. */
export function MermaidLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Mermaid", style, ...props }: MermaidLogoProps) {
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

export default MermaidLogo;
