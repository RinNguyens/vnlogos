// LinkedIn logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iIzBhNjZjMiIgZD0iTTIxOC4xMiAyMTguMTNIMTgwLjJ2LTU5LjRjMC0xNC4xNy0uMjUtMzIuNC0xOS43My0zMi40LTE5Ljc1IDAtMjIuNzggMTUuNDMtMjIuNzggMzEuMzZ2NjAuNDNIOTkuNzZWOTUuOTdoMzYuNDJ2MTYuN2guNWEzOS45IDM5LjkgMCAwIDEgMzUuOTQtMTkuNzRjMzguNDQgMCA0NS41MyAyNS4yOSA0NS41MyA1OC4xOHpNNTYuOTUgNzkuMjdhMjIuMDEgMjIuMDEgMCAxIDEgMjIuMDEtMjIuMDIgMjIgMjIgMCAwIDEtMjIgMjIuMDJtMTguOTYgMTM4Ljg2SDM3Ljk1Vjk1Ljk3aDM3Ljk3ek0yMzcuMDMuMDJIMTguOUExOC43IDE4LjcgMCAwIDAtLjAxIDE4LjQ3djIxOS4wNUExOC43IDE4LjcgMCAwIDAgMTguOSAyNTZoMjE4LjE0QTE4Ljc0IDE4Ljc0IDAgMCAwIDI1NiAyMzcuNTJWMTguNDVBMTguNyAxOC43IDAgMCAwIDIzNy4wMyAwIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMjE4LjEyIDIxOC4xM0gxODAuMnYtNTkuNGMwLTE0LjE3LS4yNS0zMi40LTE5LjczLTMyLjQtMTkuNzUgMC0yMi43OCAxNS40My0yMi43OCAzMS4zNnY2MC40M0g5OS43NlY5NS45N2gzNi40MnYxNi43aC41YTM5LjkgMzkuOSAwIDAgMSAzNS45NC0xOS43NGMzOC40NCAwIDQ1LjUzIDI1LjI5IDQ1LjUzIDU4LjE4ek01Ni45NSA3OS4yN2EyMi4wMSAyMi4wMSAwIDEgMSAyMi4wMS0yMi4wMiAyMiAyMiAwIDAgMS0yMiAyMi4wMm0xOC45NiAxMzguODZIMzcuOTVWOTUuOTdoMzcuOTd6TTIzNy4wMy4wMkgxOC45QTE4LjcgMTguNyAwIDAgMC0uMDEgMTguNDd2MjE5LjA1QTE4LjcgMTguNyAwIDAgMCAxOC45IDI1NmgyMTguMTRBMTguNzQgMTguNzQgMCAwIDAgMjU2IDIzNy41MlYxOC40NUExOC43IDE4LjcgMCAwIDAgMjM3LjAzIDAiLz48L3N2Zz4K\") center / contain no-repeat";

export type LinkedinLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** LinkedIn, brand colour #0A66C2. */
export function LinkedinLogo({ size = 48, variant = "icon", color = "currentColor", alt = "LinkedIn", style, ...props }: LinkedinLogoProps) {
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

export default LinkedinLogo;
