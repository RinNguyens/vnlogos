// AppDynamics logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4NiI+PHRpdGxlPkFwcER5bmFtaWNzPC90aXRsZT48cGF0aCBkPSJNOTkuNiAwYTE1Ni40IDE1Ni40IDAgMCAxIDg4IDI4NS43bC0yMy01Mi40QTEwMC43IDEwMC43IDAgMCAwIDg2LjggNTYuNkw2My44IDRhMTU3IDE1NyAwIDAgMSAzNS43LTRNMzYuNCA3OC43bDc4LjMgMTc4LjdxLTYuNC44LTEzLjIuOGExMDEuNSAxMDEuNSAwIDAgMS02NS0xNzkuNSIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4NiI+PHRpdGxlPkFwcER5bmFtaWNzPC90aXRsZT48cGF0aCBkPSJNOTkuNiAwYTE1Ni40IDE1Ni40IDAgMCAxIDg4IDI4NS43bC0yMy01Mi40QTEwMC43IDEwMC43IDAgMCAwIDg2LjggNTYuNkw2My44IDRhMTU3IDE1NyAwIDAgMSAzNS43LTRNMzYuNCA3OC43bDc4LjMgMTc4LjdxLTYuNC44LTEzLjIuOGExMDEuNSAxMDEuNSAwIDAgMS02NS0xNzkuNSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgcHJlc2VydmVBc3BlY3RSYXRpbz0ieE1pZFlNaWQiIHZpZXdCb3g9IjAgMCAyNTYgMjg2Ij48dGl0bGU+QXBwRHluYW1pY3M8L3RpdGxlPjxwYXRoIGQ9Ik05OS42IDBhMTU2LjQgMTU2LjQgMCAwIDEgODggMjg1LjdsLTIzLTUyLjRBMTAwLjcgMTAwLjcgMCAwIDAgODYuOCA1Ni42TDYzLjggNGExNTcgMTU3IDAgMCAxIDM1LjctNE0zNi40IDc4LjdsNzguMyAxNzguN3EtNi40LjgtMTMuMi44YTEwMS41IDEwMS41IDAgMCAxLTY1LTE3OS41Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type AppdynamicsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** AppDynamics. */
export function AppdynamicsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "AppDynamics", style, ...props }: AppdynamicsLogoProps) {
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

export default AppdynamicsLogo;
