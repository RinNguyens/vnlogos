// Octopus Deploy logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3MSI+PHBhdGggZmlsbD0iIzJmOTNlMCIgZD0iTTE3LjE2IDIwNS4yMmMyMC40Mi0xMy4xMiA0NC4zLTM1LjY3IDM1LjIxLTYyLjA4LTQuOTQtMTQuNDMtMTEuODEtMjYuODEtMTIuNzItNDIuNGE5NS41IDk1LjUgMCAwIDEgNS42OC0zOC44NkM2My43IDEyLjg2IDExOC0xMC4zNCAxNjcuMDUgNC4zOGM0NS40NCAxMy42MyA3Ni42OCA2Ni40IDU3Ljg4IDExMi4zNy0xMC44OCAyNi41Ni0xNS43MyA0Ny4xMiA4LjYgNjcuNjggNi41NiA1LjY4IDIyLjUzIDEzLjk3IDIyLjQ3IDIzLjkxIDAgMTMuMDEtMjUuNTYtMi44NC0yOC40LTUuMDIgMy4yNCA1LjY4IDM1LjM5IDM5LjE2IDE0Ljk0IDQxLjU1LTE4LjgzIDIuMTgtMzUuNDctMjQuMTItNDYuNzgtMzUuNC0xOS0xOC45Ni0xNS43IDIzLjAxLTE1Ljc5IDMxLjY4IDAgMTMuNjgtOS44IDQxLjQtMjcuMTUgMjMuMzQtMTQuMi0xNC45MS04LjkyLTM4LjY4LTE4Ljg4LTU1LjI3LTExLjE3LTE4LjE0LTI5LjIgMTguMTUtMzMuODkgMjQuOC01LjA1IDcuNC0zMC40MSA0My4zNC00MC41MiAyNC4yLTguMTgtMTUuNTQgNC44OC0zOS43NyAxMS4zNi01My45Ny0yLjM2IDUuMTItMTguOTcgMTIuNjQtMjMuODMgMTUuMTFhNjQuNyA2NC43IDAgMCAxLTM0LjQ4IDcuOTVjLTI1LjU2LTEuODQtNS45Ni0xNS4zOSA0LjQ2LTIyLjF6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMi4xOCAxOC4yMWMxLjgtMS4xNiAzLjkzLTMuMTYgMy4xMi01LjUtLjQ0LTEuMjktMS4wNC0yLjM5LTEuMTMtMy43N2E4LjUgOC41IDAgMCAxIC41Mi0zLjQ2YzEuNjItNC4zNCA2LjQ0LTYuNCAxMC44LTUuMSA0LjAyIDEuMjMgNi44IDUuOSA1LjExIDkuOTgtLjk2IDIuMzYtMS40IDQuMTguNzYgNiAuNTguNSAyIDEuMjUgMS45OSAyLjEzIDAgMS4xNi0yLjI3LS4yNC0yLjUyLS40NC4yOC41IDMuMTMgMy40OCAxLjMyIDMuNjgtMS42Ny4yLTMuMTUtMi4xMy00LjE1LTMuMTQtMS42OS0xLjY4LTEuNCAyLjA0LTEuNCAyLjgxIDAgMS4yMS0uODcgMy42OC0yLjQxIDIuMDctMS4yNy0xLjMyLS43OC0zLjQzLTEuNjgtNC45LS45Ni0xLjYxLTIuNTggMS42MS0yLjk4IDIuMi0uNDUuNjYtMi43MSAzLjg0LTMuNiAyLjE1LS43Mi0xLjM4LjQ0LTMuNTQgMS4wMS00Ljc5LS4yLjQ1LTEuNjggMS4xMi0yLjExIDEuMzRhNiA2IDAgMCAxLTMuMDYuN2MtMi4yNy0uMTYtLjUzLTEuMzYuMzktMS45NXoiLz48L3N2Zz4K\") center / contain no-repeat";

export type OctopusDeployLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Octopus Deploy, brand colour #2F93E0. */
export function OctopusDeployLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Octopus Deploy", style, ...props }: OctopusDeployLogoProps) {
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

export default OctopusDeployLogo;
