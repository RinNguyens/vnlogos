// Koyeb logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxMjEyMTIiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTAgMTIuODIyVjcuMDQ0TDExLjk4NS4xMTUgMjQgNy4wMzd2NS43N0wxMS45OTIgNS44OTJabTExLjk4NSAxLjExNEwxLjkyIDE5Ljc1OSAwIDE4LjY0NXYtMy41NTdsMTEuOTg1LTYuOTNMMjQgMTUuMDg5djMuNTQybC0xLjkyIDEuMTNabS0zLjAyOCA5Ljk0OUwzLjk1IDIxLjAwNGw4LjAzNi00LjY1NiA4LjA2NiA0LjY1Ni01LjAwOSAyLjg4LTMuMDUtMS43NTlaIi8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmZmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTAgMTIuODIyVjcuMDQ0TDExLjk4NS4xMTUgMjQgNy4wMzd2NS43N0wxMS45OTIgNS44OTJabTExLjk4NSAxLjExNEwxLjkyIDE5Ljc1OSAwIDE4LjY0NXYtMy41NTdsMTEuOTg1LTYuOTNMMjQgMTUuMDg5djMuNTQybC0xLjkyIDEuMTNabS0zLjAyOCA5Ljk0OUwzLjk1IDIxLjAwNGw4LjAzNi00LjY1NiA4LjA2NiA0LjY1Ni01LjAwOSAyLjg4LTMuMDUtMS43NTlaIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCAxMi44MjJWNy4wNDRMMTEuOTg1LjExNSAyNCA3LjAzN3Y1Ljc3TDExLjk5MiA1Ljg5MlptMTEuOTg1IDEuMTE0TDEuOTIgMTkuNzU5IDAgMTguNjQ1di0zLjU1N2wxMS45ODUtNi45M0wyNCAxNS4wODl2My41NDJsLTEuOTIgMS4xM1ptLTMuMDI4IDkuOTQ5TDMuOTUgMjEuMDA0bDguMDM2LTQuNjU2IDguMDY2IDQuNjU2LTUuMDA5IDIuODgtMy4wNS0xLjc1OVoiLz48L3N2Zz4K\") center / contain no-repeat";

export type KoyebLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Koyeb, brand colour #121212. */
export function KoyebLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Koyeb", style, ...props }: KoyebLogoProps) {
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

export default KoyebLogo;
