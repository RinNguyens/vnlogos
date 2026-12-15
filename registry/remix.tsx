// Remix logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjk3Ij48dGl0bGU+U2hhcGU8L3RpdGxlPjxwYXRoIGZpbGw9IiMxMjEyMTIiIGQ9Ik0xNDEuNyAwQzIxOCAwIDI1NiAzNi40IDI1NiA5NC40YzAgNDMuNC0yNi43IDcxLjgtNjIuOCA3Ni41IDMwLjUgNi4xIDQ4LjMgMjMuNiA1MS42IDU4bC40IDYuNC40IDYgLjQgNS41LjMgNC4xLjIgNSAuMiAyLjguMiA0LjQuMSA0LjN2Mi40bC4yIDMuOXY0LjRsLjEgMi4ydjYuMmwuMSA2LjV2My45aC03OC44VjI5MmwuMS0zIC4yLTcuNVYyNjhsLS4xLTIuOXYtM2wtLjItMy4zLS4yLTMuNHYtMS45bC0uMi0yLjgtLjItMy0uMy00LjItLjMtMy4zLS4yLTMtLjItMmMtMi42LTIyLjgtMTEuNy0zMi4xLTI3LjItMzUuMmwtMS4zLS4zLTIuNy0uNC0xLjQtLjJoLS43bC0xLjQtLjJoLTEuNWwtMS41LS4xLTEuNS0uMUgwdi02MS45aDEyNy42bDYtLjEgMi0uMSAyLS4xIDEuOC0uMmguOWwxLjgtLjMgMy40LS40IDEuNy0uM2MyMC43LTMuOCAzMS0xNC44IDMxLTM2LjIgMC0yNC4xLTE2LjgtMzguNy01MC42LTM4LjdIMFYwek04My4zIDI1MC44YzEwLjMgMCAxNC42IDUuNyAxNi4yIDExLjJsLjIuOC4xLjguMi42di45bC4xLjZ2LjlsLjEuMlYyOTdIMHYtNDYuMXoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjk3Ij48dGl0bGU+U2hhcGU8L3RpdGxlPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xNDEuNyAwQzIxOCAwIDI1NiAzNi40IDI1NiA5NC40YzAgNDMuNC0yNi43IDcxLjgtNjIuOCA3Ni41IDMwLjUgNi4xIDQ4LjMgMjMuNiA1MS42IDU4bC40IDYuNC40IDYgLjQgNS41LjMgNC4xLjIgNSAuMiAyLjguMiA0LjQuMSA0LjN2Mi40bC4yIDMuOXY0LjRsLjEgMi4ydjYuMmwuMSA2LjV2My45aC03OC44VjI5MmwuMS0zIC4yLTcuNVYyNjhsLS4xLTIuOXYtM2wtLjItMy4zLS4yLTMuNHYtMS45bC0uMi0yLjgtLjItMy0uMy00LjItLjMtMy4zLS4yLTMtLjItMmMtMi42LTIyLjgtMTEuNy0zMi4xLTI3LjItMzUuMmwtMS4zLS4zLTIuNy0uNC0xLjQtLjJoLS43bC0xLjQtLjJoLTEuNWwtMS41LS4xLTEuNS0uMUgwdi02MS45aDEyNy42bDYtLjEgMi0uMSAyLS4xIDEuOC0uMmguOWwxLjgtLjMgMy40LS40IDEuNy0uM2MyMC43LTMuOCAzMS0xNC44IDMxLTM2LjIgMC0yNC4xLTE2LjgtMzguNy01MC42LTM4LjdIMFYwek04My4zIDI1MC44YzEwLjMgMCAxNC42IDUuNyAxNi4yIDExLjJsLjIuOC4xLjguMi42di45bC4xLjZ2LjlsLjEuMlYyOTdIMHYtNDYuMXoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjEuNTEgMTguNWMuMjIgMi43OC4yMiA0LjA4LjIyIDUuNUgxNS4zbC4wMS0uODhjLjAyLS44OS4wNC0xLjgyLS4xLTMuNy0uMi0yLjc0LTEuMzgtMy4zNS0zLjU2LTMuMzVIMS41N3YtNWgxMC40YzIuNzUgMCA0LjEyLS44NCA0LjEyLTMuMDUgMC0xLjk1LTEuMzctMy4xMy00LjEyLTMuMTNIMS41N1YwaDExLjU0YzYuMjMgMCA5LjMyIDIuOTQgOS4zMiA3LjYzIDAgMy41MS0yLjE4IDUuOC01LjEyIDYuMTggMi40OC41IDMuOTMgMS45MSA0LjIgNC43TTEuNTcgMjR2LTMuNzNoNi43OWMxLjEzIDAgMS4zOC44NCAxLjM4IDEuMzVWMjRaIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type RemixLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Remix, brand colour #000000. */
export function RemixLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Remix", style, ...props }: RemixLogoProps) {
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
      src={variant === "dark" ? dark : icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default RemixLogo;
