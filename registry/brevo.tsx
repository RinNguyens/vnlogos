// Brevo logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwYjk5NmUiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDBBMTIgMTIgMCAwIDAgMCAxMmExMiAxMiAwIDAgMCAxMiAxMiAxMiAxMiAwIDAgMCAxMi0xMkExMiAxMiAwIDAgMCAxMiAwTTcuMiA0LjhoNS43NWMyLjM0IDAgMy45IDEuNCAzLjkgMy41MnEwIDEuNTItMS4xIDIuNThBNC42IDQuNiAwIDAgMSAxOCAxNC44YzAgMi44Ni0yLjY0IDUuMDEtNi4xNiA1LjAxSDcuMnptMi4wOSAxLjk1djUuNTRoLjA3Yy4yMy0uNDMuODUtLjggMi4yNC0xLjIzcTMuMDUtLjk3IDMuMDQtMi42NWMwLTEtLjc2LTEuNjYtMS45Mi0xLjY2em00Ljg3IDUuMjdxLTEuMTQuNTctMi43NiAxLjFjLTEuMjMuNC0yLjExIDEuNC0yLjExIDIuNDJ2Mi4zMWgyLjM2YzIuMzkgMCA0LjE1LTEuMzQgNC4xNS0zLjE1IDAtMS4wNy0uNjMtMi4xLTEuNjUtMi42OCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMEExMiAxMiAwIDAgMCAwIDEyYTEyIDEyIDAgMCAwIDEyIDEyIDEyIDEyIDAgMCAwIDEyLTEyQTEyIDEyIDAgMCAwIDEyIDBNNy4yIDQuOGg1Ljc1YzIuMzQgMCAzLjkgMS40IDMuOSAzLjUycTAgMS41Mi0xLjEgMi41OEE0LjYgNC42IDAgMCAxIDE4IDE0LjhjMCAyLjg2LTIuNjQgNS4wMS02LjE2IDUuMDFINy4yem0yLjA5IDEuOTV2NS41NGguMDdjLjIzLS40My44NS0uOCAyLjI0LTEuMjNxMy4wNS0uOTcgMy4wNC0yLjY1YzAtMS0uNzYtMS42Ni0xLjkyLTEuNjZ6bTQuODcgNS4yN3EtMS4xNC41Ny0yLjc2IDEuMWMtMS4yMy40LTIuMTEgMS40LTIuMTEgMi40MnYyLjMxaDIuMzZjMi4zOSAwIDQuMTUtMS4zNCA0LjE1LTMuMTUgMC0xLjA3LS42My0yLjEtMS42NS0yLjY4Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type BrevoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Brevo, brand colour #0B996E. */
export function BrevoLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Brevo", style, ...props }: BrevoLogoProps) {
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

export default BrevoLogo;
