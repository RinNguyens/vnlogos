// Vault logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPlZhdWx0PC90aXRsZT48cGF0aCBmaWxsPSIjZmZkODE0IiBkPSJtMCAwIDEyNy42IDI1NkwyNTYgMHptMTQyLjcgNTEuNGgxNC45djE0LjhoLTE0Ljl6bS0yOS42IDU5LjNIOTguM1Y5NmgxNC44em0wLTIyLjJIOTguM1Y3My43aDE0Ljh6bTAtMjIuM0g5OC4zVjUxLjRoMTQuOHptMjIuNSA2Ni44aC0xNC44di0xNC45aDE0Ljh6bTAtMjIuM2gtMTQuOFY5NmgxNC44em0wLTIyLjJoLTE0LjhWNzMuN2gxNC44em0wLTIyLjNoLTE0LjhWNTEuNGgxNC44em03LjEgNy41aDE0Ljl2MTQuOGgtMTQuOXptMCAzN1Y5NmgxNC45djE0Ljh6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMCAwIDExLjk1NSAyNEwyNCAwem0xMy4zNjYgNC44MjdoMS4zOTN2MS4zOGgtMS4zOTN6bS0yLjc3IDUuNTY5SDkuMjJWOC45OTNoMS4zODl6bTAtMi4wODdIOS4yMlY2LjkwNmgxLjM4OXptMC0yLjA4Nkg5LjIyVjQuODE5aDEuMzg5em0yLjA4NyA2LjI2M2gtMS4zNzdWMTEuMDhoMS4zODh6bTAtMi4wOWgtMS4zNzdWOC45OTNoMS4zODh6bTAtMi4wODdoLTEuMzc3VjYuOTA2aDEuMzg4em0wLTIuMDg2aC0xLjM3N1Y0LjgxOWgxLjM4OHptLjY4My42ODNoMS4zOTN2MS4zODloLTEuMzkzem0wIDMuNDc1VjguOTkzaDEuMzg5djEuMzg4WiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type VaultLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Vault, brand colour #FFEC6E. */
export function VaultLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Vault", style, ...props }: VaultLogoProps) {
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

export default VaultLogo;
