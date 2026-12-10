// Axios logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM1YTI5ZTQiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTExLjA2OCAyLjl2MTkuMzk3TDguOTU0IDI0VjcuODY0SDQuOTc1ek0xNC45MzQgMHYxNS43NjdoNC4wOTFsLTYuMiA1LjA4OVYxLjQ2OXoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM2NDM3ZTYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTExLjA2OCAyLjl2MTkuMzk3TDguOTU0IDI0VjcuODY0SDQuOTc1ek0xNC45MzQgMHYxNS43NjdoNC4wOTFsLTYuMiA1LjA4OVYxLjQ2OXoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuMDY4IDIuOXYxOS4zOTdMOC45NTQgMjRWNy44NjRINC45NzV6TTE0LjkzNCAwdjE1Ljc2N2g0LjA5MWwtNi4yIDUuMDg5VjEuNDY5eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type AxiosLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Axios, brand colour #5A29E4. */
export function AxiosLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Axios", style, ...props }: AxiosLogoProps) {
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

export default AxiosLogo;
