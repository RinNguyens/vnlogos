// YugabyteDB logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIzMyI+PHRpdGxlPnl1Z2FieXRlPC90aXRsZT48cGF0aCBmaWxsPSIjZmY1ZjNiIiBkPSJNMTQgMGg1Ny4zYzQuMSAwIDYuNC4yIDguMyAxLjFhMTEgMTEgMCAwIDEgNC42IDQuNmMxLjEgMi4yIDEuMSA1LjEgMS4xIDExdjc2LjdjMCA2LjUtLjIgMTAuMi0xLjggMTIuNWExMCAxMCAwIDAgMS02LjkgNC40Yy0yLjguNS02LS45LTEyLTMuNkwzMy4yIDkyYTcyIDcyIDAgMCAxLTIwLTEyLjFBNDUgNDUgMCAwIDEgMi41IDYzLjFDLjUgNTcuMy4xIDUwLjggMCAzOS45VjE0YzAtNC4xLjItNi40IDEuMS04LjNBMTEgMTEgMCAwIDEgNS43IDFDNy42LjEgOS45LjEgMTQgMG0xNzAuNyAwSDI0MmM0LjEgMCA2LjQuMiA4LjMgMS4xYTExIDExIDAgMCAxIDQuNiA0LjZjMS4xIDIuMiAxLjEgNS4xIDEuMSAxMXYyMy4xYzAgMTEtLjUgMTcuNS0yLjUgMjMuM0E0NSA0NSAwIDAgMSAyNDIuNyA4MGMtNS40IDUuMy0xMi45IDguOC0yNy43IDE1LjdsLTQ0LjQgMjAuN1YxNGMwLTQuMS4yLTYuNCAxLjItOC4zYTExIDExIDAgMCAxIDQuNS00LjZjMS45LTEgNC4zLTEgOC40LTEuMW0tNTguNCAxMzcgNDQuMy0yMC42djEwMi4zYzAgNC4yLS4yIDYuNS0xLjEgOC40YTExIDExIDAgMCAxLTQuNiA0LjVjLTIuMiAxLjItNS4xIDEuMi0xMSAxLjJIOTkuM2MtNC4xIDAtNi40LS4yLTguMy0xLjJhMTEgMTEgMCAwIDEtNC42LTQuNWMtMS0yLjItMS01LjItMS0xMXYtMjMuM2MwLTExIC40LTE3LjQgMi40LTIzLjJhNDUgNDUgMCAwIDEgMTAuOC0xNi45YzUuNC01LjMgMTIuOS04LjggMjcuNy0xNS43Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIzMyI+PHRpdGxlPnl1Z2FieXRlPC90aXRsZT48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0xNCAwaDU3LjNjNC4xIDAgNi40LjIgOC4zIDEuMWExMSAxMSAwIDAgMSA0LjYgNC42YzEuMSAyLjIgMS4xIDUuMSAxLjEgMTF2NzYuN2MwIDYuNS0uMiAxMC4yLTEuOCAxMi41YTEwIDEwIDAgMCAxLTYuOSA0LjRjLTIuOC41LTYtLjktMTItMy42TDMzLjIgOTJhNzIgNzIgMCAwIDEtMjAtMTIuMUE0NSA0NSAwIDAgMSAyLjUgNjMuMUMuNSA1Ny4zLjEgNTAuOCAwIDM5LjlWMTRjMC00LjEuMi02LjQgMS4xLTguM0ExMSAxMSAwIDAgMSA1LjcgMUM3LjYuMSA5LjkuMSAxNCAwbTE3MC43IDBIMjQyYzQuMSAwIDYuNC4yIDguMyAxLjFhMTEgMTEgMCAwIDEgNC42IDQuNmMxLjEgMi4yIDEuMSA1LjEgMS4xIDExdjIzLjFjMCAxMS0uNSAxNy41LTIuNSAyMy4zQTQ1IDQ1IDAgMCAxIDI0Mi43IDgwYy01LjQgNS4zLTEyLjkgOC44LTI3LjcgMTUuN2wtNDQuNCAyMC43VjE0YzAtNC4xLjItNi40IDEuMi04LjNhMTEgMTEgMCAwIDEgNC41LTQuNmMxLjktMSA0LjMtMSA4LjQtMS4xbS01OC40IDEzNyA0NC4zLTIwLjZ2MTAyLjNjMCA0LjItLjIgNi41LTEuMSA4LjRhMTEgMTEgMCAwIDEtNC42IDQuNWMtMi4yIDEuMi01LjEgMS4yLTExIDEuMkg5OS4zYy00LjEgMC02LjQtLjItOC4zLTEuMmExMSAxMSAwIDAgMS00LjYtNC41Yy0xLTIuMi0xLTUuMi0xLTExdi0yMy4zYzAtMTEgLjQtMTcuNCAyLjQtMjMuMmE0NSA0NSAwIDAgMSAxMC44LTE2LjljNS40LTUuMyAxMi45LTguOCAyNy43LTE1LjciLz48L3N2Zz4K\") center / contain no-repeat";

export type YugabyteLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** YugabyteDB, brand colour #FF5F3B. */
export function YugabyteLogo({ size = 48, variant = "icon", color = "currentColor", alt = "YugabyteDB", style, ...props }: YugabyteLogoProps) {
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

export default YugabyteLogo;
