// JSR logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgLTMgMTMgMTMiPjxwYXRoIGZpbGw9IiMwODMzNDQiIGQ9Ik0wIDJoMlYwaDd2MWg0djRoLTJ2Mkg0VjZIMCIvPjxwYXRoIGZpbGw9IiNmN2RmMWUiIGQ9Ik0xIDNoMXYxaDFWMWgxdjRIMW00LTRoM3YxSDZ2MWgydjNINVY1aDJWNEg1bTQtMmgzdjJoLTFWM2gtMXYzSDkiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMy42OTIgNS41Mzh2My42OTNIMHY3LjM4NGg3LjM4NXYxLjg0N2gxMi45MjN2LTMuNjkzSDI0VjcuMzg1aC03LjM4NVY1LjUzOFptMS44NDYgMS44NDdoMS44NDd2Ny4zODRIMS44NDZ2LTMuNjkyaDEuODQ2djEuODQ2aDEuODQ2em0zLjY5MyAwaDUuNTM4VjkuMjNoLTMuNjkydjEuODQ2aDMuNjkydjUuNTM4SDkuMjMxVjE0Ljc3aDMuNjkydi0xLjg0Nkg5LjIzMVptNy4zODQgMS44NDZoNS41Mzl2My42OTJoLTEuODQ2di0xLjg0NmgtMS44NDZ2NS41MzhoLTEuODQ3eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type JsrLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** JSR, brand colour #F7DF1E. */
export function JsrLogo({ size = 48, variant = "icon", color = "currentColor", alt = "JSR", style, ...props }: JsrLogoProps) {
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

export default JsrLogo;
