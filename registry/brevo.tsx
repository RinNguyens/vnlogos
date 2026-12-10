// Brevo logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwYjk5NmUiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDBBMTIgMTIgMCAwIDAgMCAxMmExMiAxMiAwIDAgMCAxMiAxMiAxMiAxMiAwIDAgMCAxMi0xMkExMiAxMiAwIDAgMCAxMiAwTTcuMiA0LjhoNS43NDdjMi4zNCAwIDMuODk1IDEuNDA2IDMuODk1IDMuNTE2IDAgMS4wMjItLjM0OCAxLjg2Mi0xLjA5IDIuNTg4QzE3LjE4OSAxMS44MTIgMTggMTMuMjIgMTggMTQuNzg1YzAgMi44Ni0yLjY0IDUuMDE2LTYuMTY0IDUuMDE2SDcuMTk5di0xNXptMi4wODUgMS45NTJ2NS41MzdoLjA3Yy4yMzMtLjQzMi44NTgtLjc5NiAyLjI0OS0xLjIyNiAyLjAzOS0uNjU5IDMuMDM3LTEuNTIgMy4wMzctMi42NTUgMC0uOTk4LS43NjYtMS42NTYtMS45MjQtMS42NTZ6bTQuODcgNS4yNjZjLS43NjYuMzg1LTEuNjcuNzQ4LTIuNzYgMS4xMS0xLjIyOS4zODctMi4xMSAxLjM4Ni0yLjExIDIuNDA3djIuMzE1aDIuMzY1YzIuMzg3IDAgNC4xNDktMS4zNCA0LjE0OS0zLjE1NSAwLTEuMDY3LS42MjUtMi4wODctMS42NDUtMi42Nzd6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMEExMiAxMiAwIDAgMCAwIDEyYTEyIDEyIDAgMCAwIDEyIDEyIDEyIDEyIDAgMCAwIDEyLTEyQTEyIDEyIDAgMCAwIDEyIDBNNy4yIDQuOGg1Ljc0N2MyLjM0IDAgMy44OTUgMS40MDYgMy44OTUgMy41MTYgMCAxLjAyMi0uMzQ4IDEuODYyLTEuMDkgMi41ODhDMTcuMTg5IDExLjgxMiAxOCAxMy4yMiAxOCAxNC43ODVjMCAyLjg2LTIuNjQgNS4wMTYtNi4xNjQgNS4wMTZINy4xOTl2LTE1em0yLjA4NSAxLjk1MnY1LjUzN2guMDdjLjIzMy0uNDMyLjg1OC0uNzk2IDIuMjQ5LTEuMjI2IDIuMDM5LS42NTkgMy4wMzctMS41MiAzLjAzNy0yLjY1NSAwLS45OTgtLjc2Ni0xLjY1Ni0xLjkyNC0xLjY1NnptNC44NyA1LjI2NmMtLjc2Ni4zODUtMS42Ny43NDgtMi43NiAxLjExLTEuMjI5LjM4Ny0yLjExIDEuMzg2LTIuMTEgMi40MDd2Mi4zMTVoMi4zNjVjMi4zODcgMCA0LjE0OS0xLjM0IDQuMTQ5LTMuMTU1IDAtMS4wNjctLjYyNS0yLjA4Ny0xLjY0NS0yLjY3N3oiLz48L3N2Zz4K\") center / contain no-repeat";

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
