// Product Hunt logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9InByb2R1Y3RodW50LWEiIHgxPSI1MCUiIHgyPSI1MCUiIHkxPSIwJSIgeTI9IjEwMCUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNkYTU1MmYiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNkMDRiMjUiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9InVybCgjcHJvZHVjdGh1bnQtYSkiIGQ9Ik0xMjggMjU2YTEyOCAxMjggMCAxIDAgMC0yNTYgMTI4IDEyOCAwIDAgMCAwIDI1NiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik05NiA3Ni44djEwMi40aDE5LjJ2LTMyaDI5YzE5LjQtLjUgMzUtMTYuMiAzNS0zNS4yYTM1IDM1IDAgMCAwLTM1LTM1LjJ6bTQ4LjUgNTEuMmgtMjkuM1Y5NmgyOS4zYzguNiAwIDE1LjUgNy4yIDE1LjUgMTZzLTcgMTYtMTUuNSAxNiIvPjwvZz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTMuNjA0IDguNGgtMy40MDVWMTJoMy40MDVhMS44IDEuOCAwIDEgMCAwLTMuNk0xMiAwQzUuMzcyIDAgMCA1LjM3MiAwIDEyczUuMzcyIDEyIDEyIDEyIDEyLTUuMzcyIDEyLTEyUzE4LjYyOCAwIDEyIDBtMS42MDQgMTQuNGgtMy40MDVWMThINy44MDFWNmg1LjgwNGE0LjIgNC4yIDAgMSAxLS4wMDEgOC40Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type ProducthuntLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Product Hunt, brand colour #DA552F. */
export function ProducthuntLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Product Hunt", style, ...props }: ProducthuntLogoProps) {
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

export default ProducthuntLogo;
