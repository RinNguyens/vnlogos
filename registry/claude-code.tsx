// Claude Code logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE2MSI+PHRpdGxlPkNsYXVkZSBDb2RlPC90aXRsZT48cGF0aCBmaWxsPSIjZDk3NzU3IiBkPSJNMjIzLjk3OSA2My43OUgyNTZ2MzMuMDg3aC0zMnYzMi4yOTloLTE1Ljg2MXYzMS4xNTdIMTkydi0zMS4xNTdoLTE1Ljg2MXYzMS4xNTdIMTYwdi0zMS4xNTdIOTZ2MzEuMTU3SDc5Ljg3MnYtMzEuMTU3SDY0djMxLjE1N0g0Ny44NjF2LTMxLjE1N0gzMnYtMzIuMzFIMFY2My44aDMyVi4zMzNoMTkxLjk3OXpNNjQgNjMuNzloMTUuODcyVjMzLjQySDY0em0xMTIuMTA3IDBIMTkyVjMzLjQyaC0xNS44OTN6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE2MSI+PHRpdGxlPkNsYXVkZSBDb2RlPC90aXRsZT48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0yMjMuOTc5IDYzLjc5SDI1NnYzMy4wODdoLTMydjMyLjI5OWgtMTUuODYxdjMxLjE1N0gxOTJ2LTMxLjE1N2gtMTUuODYxdjMxLjE1N0gxNjB2LTMxLjE1N0g5NnYzMS4xNTdINzkuODcydi0zMS4xNTdINjR2MzEuMTU3SDQ3Ljg2MXYtMzEuMTU3SDMydi0zMi4zMUgwVjYzLjhoMzJWLjMzM2gxOTEuOTc5ek02NCA2My43OWgxNS44NzJWMzMuNDJINjR6bTExMi4xMDcgMEgxOTJWMzMuNDJoLTE1Ljg5M3oiLz48L3N2Zz4K\") center / contain no-repeat";

export type ClaudeCodeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Claude Code, brand colour #D97757. */
export function ClaudeCodeLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Claude Code", style, ...props }: ClaudeCodeLogoProps) {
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

export default ClaudeCodeLogo;
