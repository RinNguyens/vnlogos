// Google Lens logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjIxLjEyIDIxLjEyIDE0OS43NiAxNDkuNzYiPjx0aXRsZT5Hb29nbGUgTGVuczwvdGl0bGU+PHJlY3QgZmlsbD0ibm9uZSIgaGVpZ2h0PSIxOTIiIHdpZHRoPSIxOTIiLz48Y2lyY2xlIGZpbGw9IiMzNEE4NTMiIGN4PSIxNDQuMDciIGN5PSIxNDQiIHI9IjE2Ii8+PGNpcmNsZSBmaWxsPSIjNDI4NUY0IiBjeD0iOTYuMDciIGN5PSIxMDQiIHI9IjI0Ii8+PHBhdGggZmlsbD0iI0VBNDMzNSIgZD0iTTI0LDEzNS4yYzAsMTguMTEsMTQuNjksMzIuOCwzMi44LDMyLjhIOTZ2LTE2bC00MC4xLTAuMWMtOC44LDAtMTUuOS04LjE5LTE1LjktMTcuOXYtMThIMjRWMTM1LjJ6Ii8+PHBhdGggZmlsbD0iI0ZCQkMwNSIgZD0iTTE2OCw3Mi44YzAtMTguMTEtMTQuNjktMzIuOC0zMi44LTMyLjhIMTE2bDIwLDE2YzguOCwwLDE2LDguMjksMTYsMTh2MzBoMTZWNzIuOHoiLz48cGF0aCBmaWxsPSIjNDI4NUY0IiBkPSJNMTEyLDI0bC0zMiwwTDY4LDQwSDU2LjhDMzguNjksNDAsMjQsNTQuNjksMjQsNzIuOFY5MmgxNlY3NGMwLTkuNzEsNy4yLTE4LDE2LTE4aDgwTDExMiwyNHoiLz48L3N2Zz4=";

export type GoogleLensLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Google Lens, brand colour #4285F4. */
export function GoogleLensLogo({ size = 48, alt = "Google Lens", style, ...props }: GoogleLensLogoProps) {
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

export default GoogleLensLogo;
