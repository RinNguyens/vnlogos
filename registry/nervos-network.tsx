// Nervos Network logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBkPSJNOTEuMSA4OXY3MWgxOC4zdi0zOC43aDE0em01My4yIDB2MzguNmgtMTRsMzIuMyAzMi40Vjg5eiIvPjwvc3ZnPgo=";

export type NervosNetworkLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Nervos Network, brand colour #FFFFFF. */
export function NervosNetworkLogo({ size = 48, alt = "Nervos Network", style, ...props }: NervosNetworkLogoProps) {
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

export default NervosNetworkLogo;
