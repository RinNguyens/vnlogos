// Frax logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImZyYXgtYyI+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1IiByPSIxMjUiLz48L2NsaXBQYXRoPjwvZGVmcz48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIgZmlsbD0iI2ZmZiIvPjxnIGNsaXAtcGF0aD0idXJsKCNmcmF4LWMpIj48cGF0aCBkPSJNMTIwIDYuOEExMTggMTE4IDAgMCAwIDguOSAxNDggMTE4LjQgMTE4LjQgMCAxIDAgMTIwIDYuOE04MC45IDYzLjNsOS44IDkuNSAyLjYtMS41YTYzIDYzIDAgMCAxIDYyLjQtLjVsMy40IDIgLjcuMyA5LjYtOS42IDkuNi05LjYgOC43IDguNyA4LjcgOC42LTkuNiA5LjZjLTUuMiA1LjMtOS42IDkuNy05LjYgOS45bDEuNSAyLjZhNjMgNjMgMCAwIDEgLjUgNjIuNGwtMiAzLjQtLjMuNyA5LjYgOS42IDkuNiA5LjYtOC43IDguNy04LjcgOC43LTkuNS05LjYtOS44LTkuNi0yLjcgMS41YTYzIDYzIDAgMCAxLTY1LjctMS40bC0uNy0uNC05LjcgOS42LTkuNiA5LjYtOC43LTguNy04LjctOC43IDkuNi05LjVjNS4zLTUuMyA5LjUtOS43IDkuNS05LjhzLS42LTEuNC0xLjQtMi43QTYzIDYzIDAgMCAxIDcyLjggOTFsLjQtLjctOS42LTkuN0w1NCA3MWw4LjYtOC42IDguOC04LjZzNC40IDQuMiA5LjYgOS41bTM5LjcgMjQuMmEzNy43IDM3LjcgMCAxIDAgOC45IDc0LjkgMzcuNyAzNy43IDAgMCAwLTguOS03NC45Ii8+PC9nPjwvc3ZnPgo=";

export type FraxLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Frax, brand colour #000000. */
export function FraxLogo({ size = 48, alt = "Frax", style, ...props }: FraxLogoProps) {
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

export default FraxLogo;
