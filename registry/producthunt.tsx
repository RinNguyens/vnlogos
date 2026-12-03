// Product Hunt logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9InByb2R1Y3RodW50LWEiIHgxPSI1MCUiIHgyPSI1MCUiIHkxPSIwJSIgeTI9IjEwMCUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNkYTU1MmYiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNkMDRiMjUiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9InVybCgjcHJvZHVjdGh1bnQtYSkiIGQ9Ik0xMjggMjU2YzcwLjY5NCAwIDEyOC01Ny4zMDYgMTI4LTEyOFMxOTguNjk0IDAgMTI4IDAgMCA1Ny4zMDYgMCAxMjhzNTcuMzA2IDEyOCAxMjggMTI4Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTk2IDc2Ljh2MTAyLjRoMTkuMnYtMzJoMjkuMDU2YzE5LjI5Ni0uNTEyIDM0Ljk0NC0xNi4xNiAzNC45NDQtMzUuMiAwLTE5LjU1Mi0xNS42NDgtMzUuMi0zNC45NDQtMzUuMnptNDguNDkzIDUxLjJIMTE1LjJWOTZoMjkuMjkzYzguNTYzIDAgMTUuNTA3IDcuMTY4IDE1LjUwNyAxNnMtNi45NDQgMTYtMTUuNTA3IDE2Ii8+PC9nPjwvc3ZnPgo=";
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
