// Coding Dojo logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgLTUgNDQgNDQiPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTS40ODQuNDhjLjI2Ny4yNjQgMS44OCAxLjgwMSAzLjU4NyAzLjQxN2wzLjEwMiAyLjkzNmgyLjY1MXY1LjA0NGgtMS43OHY1LjEyNWgxLjc4djE3LjAwMWg1LjMzN3YtMTYuOTJoMTMuNTA0djE2LjkyaDUuMzM3VjE3LjAwMmgxLjc4di01LjEyNWgtMS43OFY2LjgzM2gyLjY1MWwzLjEwMi0yLjkzNkE1MDUgNTA1IDAgMCAwIDQzLjM0MS40OGwuNDg1LS40OEgwem0yOC4yNjIgOC43OTR2Mi42MDNIMTUuMDhWNi42N2gxMy42NjZ6IiBjbGlwLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgLTUgNDQgNDQiPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTS40ODQuNDhjLjI2Ny4yNjQgMS44OCAxLjgwMSAzLjU4NyAzLjQxN2wzLjEwMiAyLjkzNmgyLjY1MXY1LjA0NGgtMS43OHY1LjEyNWgxLjc4djE3LjAwMWg1LjMzN3YtMTYuOTJoMTMuNTA0djE2LjkyaDUuMzM3VjE3LjAwMmgxLjc4di01LjEyNWgtMS43OFY2LjgzM2gyLjY1MWwzLjEwMi0yLjkzNkE1MDUgNTA1IDAgMCAwIDQzLjM0MS40OGwuNDg1LS40OEgwem0yOC4yNjIgOC43OTR2Mi42MDNIMTUuMDhWNi42N2gxMy42NjZ6IiBjbGlwLXJ1bGU9ImV2ZW5vZGQiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyBmaWxsPSJjdXJyZW50Q29sb3IiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgdmlld0JveD0iMCAtNSA0NCA0NCI+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNLjQ4NC40OGMuMjY3LjI2NCAxLjg4IDEuODAxIDMuNTg3IDMuNDE3bDMuMTAyIDIuOTM2aDIuNjUxdjUuMDQ0aC0xLjc4djUuMTI1aDEuNzh2MTcuMDAxaDUuMzM3di0xNi45MmgxMy41MDR2MTYuOTJoNS4zMzdWMTcuMDAyaDEuNzh2LTUuMTI1aC0xLjc4VjYuODMzaDIuNjUxbDMuMTAyLTIuOTM2QTUwNSA1MDUgMCAwIDAgNDMuMzQxLjQ4bC40ODUtLjQ4SDB6bTI4LjI2MiA4Ljc5NHYyLjYwM0gxNS4wOFY2LjY3aDEzLjY2NnoiIGNsaXAtcnVsZT0iZXZlbm9kZCIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type CodingDojoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Coding Dojo. */
export function CodingDojoLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Coding Dojo", style, ...props }: CodingDojoLogoProps) {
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

export default CodingDojoLogo;
