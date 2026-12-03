// XState logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMyYzNlNTAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE1Ljg5MSAwaDYuMDIzbC02LjA4NSAxMC41NjNBMTAuNjUgMTAuNjUgMCAwIDEgMTUuODkxIDBtNi4wNTUgMjMuOTk5TDguMDc4LjAwMUgyLjA1NWw2LjkxOSAxMi4wMTVMMi4wNTUgMjRoNi4wMjNMMTIgMTcuMjM2IDE1Ljg5MiAyNHoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM0NzY0ODEiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE1Ljg5MSAwaDYuMDIzbC02LjA4NSAxMC41NjNBMTAuNjUgMTAuNjUgMCAwIDEgMTUuODkxIDBtNi4wNTUgMjMuOTk5TDguMDc4LjAwMUgyLjA1NWw2LjkxOSAxMi4wMTVMMi4wNTUgMjRoNi4wMjNMMTIgMTcuMjM2IDE1Ljg5MiAyNHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTUuODkxIDBoNi4wMjNsLTYuMDg1IDEwLjU2M0ExMC42NSAxMC42NSAwIDAgMSAxNS44OTEgMG02LjA1NSAyMy45OTlMOC4wNzguMDAxSDIuMDU1bDYuOTE5IDEyLjAxNUwyLjA1NSAyNGg2LjAyM0wxMiAxNy4yMzYgMTUuODkyIDI0eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type XstateLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** XState, brand colour #2C3E50. */
export function XstateLogo({ size = 48, variant = "icon", color = "currentColor", alt = "XState", style, ...props }: XstateLogoProps) {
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

export default XstateLogo;
