// Octopus Deploy logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3MSI+PHBhdGggZmlsbD0iIzJmOTNlMCIgZD0iTTE3LjE1NiAyMDUuMjE5YzIwLjQyLTEzLjEyIDQ0LjMwNC0zNS42NyAzNS4yMTYtNjIuMDgzLTQuOTQyLTE0LjQyNy0xMS44MTUtMjYuODEtMTIuNzI0LTQyLjRhOTUuNSA5NS41IDAgMCAxIDUuNjgtMzguODUyYzE4LjM3NS00OS4wMTkgNzIuNjc2LTcyLjIyMSAxMjEuNzIzLTU3LjUxIDQ1LjQ0IDEzLjYzMiA3Ni42OCA2Ni40IDU3Ljg4IDExMi4zNzktMTAuODc4IDI2LjU1NC0xNS43MzQgNDcuMTE1IDguNjA0IDY3LjY3NyA2LjU2IDUuNjggMjIuNTIyIDEzLjk3MyAyMi40NjUgMjMuOTEzIDAgMTMuMDA3LTI1LjU2LTIuODQtMjguNC01LjAyNyAzLjIzNyA1LjY4IDM1LjM4NiAzOS4xNjQgMTQuOTM4IDQxLjU1LTE4LjgyOSAyLjE4Ni0zNS40NzEtMjQuMTEyLTQ2Ljc3NS0zNS4zODctMTktMTguOTcxLTE1LjcwNSAyMy4wMDQtMTUuNzkgMzEuNjY2IDAgMTMuNjg5LTkuNzk4IDQxLjQwNy0yNy4xNSAyMy4zNDUtMTQuMi0xNC45MS04LjkxOC0zOC42ODEtMTguODg2LTU1LjI2Ny0xMS4xNjItMTguMTQ3LTI5LjE5NiAxOC4xNDgtMzMuODgyIDI0Ljc5NC01LjA1NSA3LjQxMi0zMC40MTYgNDMuMzM4LTQwLjUyNyAyNC4xOTYtOC4xNzktMTUuNTM0IDQuODg1LTM5Ljc2IDExLjM2LTUzLjk2LTIuMzU3IDUuMTEyLTE4Ljk3IDEyLjYzOC0yMy44MjcgMTUuMTFhNjQuNjcgNjQuNjcgMCAwIDEtMzQuNDc4IDcuOTUxYy0yNS41Ni0xLjg0Ni01Ljk2NC0xNS4zOTMgNC40NTktMjIuMDk1eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMi4xOCAxOC4yMTJjMS44MDUtMS4xNjIgMy45MjgtMy4xNjIgMy4xMjItNS41MS0uNDM3LTEuMjgyLTEuMDQ2LTIuMzc5LTEuMTI3LTMuNzYyYTguNSA4LjUgMCAwIDEgLjUxNS0zLjQ2QzYuMzEgMS4xNCAxMS4xMjYtLjkxNyAxNS40ODEuMzg5YzQuMDMgMS4yMTYgNi44MDggNS44OTMgNS4xMTkgOS45NzMtLjk2NSAyLjM1Ni0xLjM5NSA0LjE3My43NTUgNi4wMDYuNTgyLjQ5NiAyIDEuMjQgMS45OTIgMi4xMjMgMCAxLjE2My0yLjI3LS4yNDQtMi41MjItLjQ0NS4yODYuNTAzIDMuMTM4IDMuNDg3IDEuMzI1IDMuNjg4LTEuNjcuMTk0LTMuMTQ3LTIuMTM5LTQuMTUtMy4xNDItMS42ODYtMS42ODItMS4zOTUgMi4wNDItMS40MDMgMi44MSAwIDEuMjEyLS44NjggMy42NzYtMi40MSAyLjA3Mi0xLjI3LTEuMzIxLS43NzUtMy40MzMtMS42NzQtNC45MDUtLjk2OC0xLjYxMi0yLjU4IDEuNjEyLTIuOTgzIDIuMi0uNDUuNjYtMi43MTMgMy44NDQtMy41OTYgMi4xNDctLjcyNS0xLjM4LjQzNC0zLjUzOCAxLjAwNy00Ljc4NS0uMjA5LjQ1My0xLjY4NSAxLjEyMy0yLjExNSAxLjM0YTUuNzQgNS43NCAwIDAgMS0zLjA1Ny43MDZjLTIuMjY3LS4xNjMtLjUyNy0xLjM2OC4zODctMS45NnoiLz48L3N2Zz4K\") center / contain no-repeat";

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
