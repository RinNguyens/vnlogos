// Coda logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3NSI+PHRpdGxlPkNvZGE8L3RpdGxlPjxwYXRoIGZpbGw9IiNmNDZhNTQiIGQ9Ik0yMzMgMEgyM0EyMyAyMyAwIDAgMCAwIDIyLjl2MjI4LjVhMjMgMjMgMCAwIDAgMjMgMjIuOWgyMTBhMjMgMjMgMCAwIDAgMjMtMjIuOXYtMTAuNmEyNjI1IDI2MjUgMCAwIDEtLjgtNTUuM2MwLTcuMi01LjMtMTMuMy0xMi4yLTEzLjMtNy42IDAtMTIuNiA0LjYtMTYuNCA4LjQtMTEuNSAxMC4zLTI4LjcgMTIuMi00My42IDkuNWE1NC40IDU0LjQgMCAwIDEtNDUuOC01My4zQTU1IDU1IDAgMCAxIDE4MyA4My40YzE0LjUtMi42IDMyLjEtLjcgNDMuNiA5LjUgNC4yIDMuOSA5LjEgOC40IDE2LjQgOC40IDYuOSAwIDEyLjItNiAxMi4yLTEzLjMgMC0xMi42LjQtNDEuNS44LTU1LjJ2LTEwQTIzIDIzIDAgMCAwIDIzMyAwIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjEuMiAwSDIuOGEyIDIgMCAwIDAtMiAydjIwYzAgMS4xLjkgMiAyIDJoMTguNGEyIDIgMCAwIDAgMi0ydi0uOTNjLS4wMy0xLjItLjA3LTMuNy0uMDctNC44NCAwLS42My0uNDYtMS4xNi0xLjA3LTEuMTYtLjY2IDAtMS4xLjQtMS40My43My0xIC45LTIuNTEgMS4wNy0zLjgyLjgzYTQuNzYgNC43NiAwIDAgMS00LjAxLTQuNjcgNC44IDQuOCAwIDAgMSA0LjAxLTQuNjZjMS4yNy0uMjMgMi44MS0uMDcgMy44Mi44My4zNi4zNC44Ljc0IDEuNDMuNzQuNiAwIDEuMDctLjU0IDEuMDctMS4xNyAwLTEuMS4wNC0zLjYzLjA3LTQuODNWMmEyIDIgMCAwIDAtMi0yIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type CodaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Coda, brand colour #F46A54. */
export function CodaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Coda", style, ...props }: CodaLogoProps) {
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

export default CodaLogo;
