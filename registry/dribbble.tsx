// Dribbble logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2U3NGQ4OSIgZD0iTTEyOCA4LjVhMTE5LjMgMTE5LjMgMCAxIDEgLjIgMjM4LjZBMTE5LjMgMTE5LjMgMCAwIDEgMTI4IDguNSIvPjxwYXRoIGZpbGw9IiNiMjIxNWEiIGQ9Ik0xMjggMjU1LjdBMTI4IDEyOCAwIDAgMSAwIDEyNy45YTEyOCAxMjggMCAwIDEgMjU2LS4xYzAgNzAuNS01Ny40IDEyNy45LTEyOCAxMjcuOW0xMDcuOS0xMTAuNGExNjEgMTYxIDAgMCAwLTY4LjEtNC43IDQ2NyA0NjcgMCAwIDEgMjEuMiA3Ny44IDEwOSAxMDkgMCAwIDAgNDYuOS03My4xbS02NS4yIDgzLjJjLTEuNi05LjYtOC00My0yMy4zLTgyLjhsLS43LjJjLTYxLjcgMjEuNS04My44IDY0LjItODUuOCA2OC4yYTEwOSAxMDkgMCAwIDAgMTA5LjggMTQuNE00Ni44IDIwMWMyLjUtNC4yIDMyLjUtNTMuOCA4OC45LTcyLjFsNC4zLTEuM3EtNC05LjMtOC45LTE4LjVhNDA0IDQwNCAwIDAgMS0xMTIuNCAxNS41bC0uMSAzLjNjLjEgMjguMSAxMC43IDUzLjcgMjguMiA3My4xTTIxIDEwNS42YzQuOS4xIDQ5LjkuMyAxMDEuMS0xMy4zQzEwNCA2MC4xIDg0LjQgMzMuMSA4MS42IDI5LjJBMTEwIDExMCAwIDAgMCAyMSAxMDUuNm04MS40LTgzLjhjMyA0IDIyLjkgMzEgNDAuOCA2My45IDM4LjktMTQuNiA1NS4zLTM2LjYgNTcuMy0zOS40YTEwOSAxMDkgMCAwIDAtOTguMS0yNC41bTExMC4yIDM3LjFjLTIuMyAzLjEtMjAuNiAyNi42LTYxIDQzLjFhNDUyIDQ1MiAwIDAgMSA5LjcgMjEuNGMzNi40LTQuNiA3Mi41IDIuOCA3Ni4xIDMuNS0uMy0yNS43LTkuNS00OS40LTI0LjgtNjgiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMjRDNS4zOSAyNCAwIDE4LjYxIDAgMTJTNS4zOSAwIDEyIDBzMTIgNS4zOSAxMiAxMi01LjM4IDEyLTEyIDEybTEwLjEyLTEwLjM2Yy0uMzUtLjEtMy4xNy0uOTUtNi4zOC0uNDRhNDQgNDQgMCAwIDEgMS45OSA3LjMxIDEwLjMgMTAuMyAwIDAgMCA0LjQtNi44N3pNMTYgMjEuNDVjLS4xNS0uOS0uNzUtNC4wMy0yLjE5LTcuNzdsLS4wNi4wMmMtNS44IDIuMDItNy44NiA2LjAzLTguMDQgNi40QTEwIDEwIDAgMCAwIDEyIDIyLjI3cTIuMTQtLjAyIDQtLjgyTTQuMzggMTguODdjLjI0LS40IDMuMDUtNS4wNiA4LjM0LTYuNzdsLjQtLjEycS0uMzktLjg3LS44My0xLjc0QTM4IDM4IDAgMCAxIDEuNzYgMTEuN3YuMzFjMCAyLjYzLjk5IDUuMDQgMi42MyA2Ljg2ek0xLjk2IDkuOTFjLjQ2LjAxIDQuNjkuMDMgOS40OC0xLjI0YTY2IDY2IDAgMCAwLTMuOC01LjkzQTEwLjMgMTAuMyAwIDAgMCAxLjk3IDkuOXpNOS42IDIuMDVhNTUgNTUgMCAwIDEgMy44MiA2YzMuNjUtMS4zNiA1LjItMy40NCA1LjM4LTMuN0ExMC4yIDEwLjIgMCAwIDAgMTIgMS43NnEtMS4yNCAwLTIuNC4yOW0xMC4zNCAzLjQ5Yy0uMjIuMjktMS45NCAyLjQ5LTUuNzMgNC4wNHEuMzYuNzMuNjggMS40OGwuMjIuNTNhMjQgMjQgMCAwIDEgNy4xNC4zMyAxMCAxMCAwIDAgMC0yLjMtNi4zOHoiLz48L3N2Zz4K\") center / contain no-repeat";

export type DribbbleLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Dribbble, brand colour #EA4C89. */
export function DribbbleLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Dribbble", style, ...props }: DribbbleLogoProps) {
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

export default DribbbleLogo;
