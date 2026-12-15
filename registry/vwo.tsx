// VWO logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgNTEyIDE3MCI+PHBhdGggZmlsbD0iI2JmMzA3OCIgZD0iTTQyNy43IDBjLTMuMTQgMC02LjkxIDAtMTAuMDUuNjNMMzk5LjQgMzIuNTZjOC4xNy01LjAxIDE4LjIzLTcuNTIgMjguMy03LjUyIDMyLjcgMCA1OS43NSAyNi45MiA1OS43NSA1OS40OHMtMjcuMDQgNTkuNDctNTkuNzUgNTkuNDctNTkuMTMtMjYuMy01OS43Ni01OC44NWwtMTguODYgMzEuOTNjMTIuNTggMzAuNjggNDMuNCA1MS45NyA3Ny45OSA1MS45NyA0Ni41NCAwIDg0LjkxLTM4LjIgODQuOTEtODQuNTJDNTEyLjYyIDM4LjE5IDQ3NC4yNSAwIDQyNy43MSAwIi8+PHBhdGggZmlsbD0iIzgwMjA1MCIgZD0ibTE3MS4wOCA4OC4yNyAxNC40Ny0yNS4wNCAzMi43IDU1LjcyTDI1NiA1NC40N2wzNy43MyA2NC40OEwzNTguNTIgOS40QTE4LjggMTguOCAwIDAgMSAzNzQuODcgMGgxOC4yNGwtOTkuMzggMTY5LjA0TDI1NiAxMDQuNTVsLTM3Ljc0IDY0LjQ5eiIvPjxwYXRoIGZpbGw9IiMyNjEzNGQiIGQ9Ik0xOTguMTMgMCA5OC43NSAxNjkuMDQgMCAwaDE4LjI0YzYuOTIgMCAxMy4yMSAzLjc2IDE2LjM1IDkuMzlsNjQuMTYgMTEwLjE5TDE2My41NCA5LjM5QTE4LjggMTguOCAwIDAgMSAxNzkuODkgMHoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgNTEyIDE3MCI+PHBhdGggZmlsbD0iI2JmMzA3OCIgZD0iTTQyNy43IDBjLTMuMTQgMC02LjkxIDAtMTAuMDUuNjNMMzk5LjQgMzIuNTZjOC4xNy01LjAxIDE4LjIzLTcuNTIgMjguMy03LjUyIDMyLjcgMCA1OS43NSAyNi45MiA1OS43NSA1OS40OHMtMjcuMDQgNTkuNDctNTkuNzUgNTkuNDctNTkuMTMtMjYuMy01OS43Ni01OC44NWwtMTguODYgMzEuOTNjMTIuNTggMzAuNjggNDMuNCA1MS45NyA3Ny45OSA1MS45NyA0Ni41NCAwIDg0LjkxLTM4LjIgODQuOTEtODQuNTJDNTEyLjYyIDM4LjE5IDQ3NC4yNSAwIDQyNy43MSAwIi8+PHBhdGggZmlsbD0iI2IxMmM2ZiIgZD0ibTE3MS4wOCA4OC4yNyAxNC40Ny0yNS4wNCAzMi43IDU1LjcyTDI1NiA1NC40N2wzNy43MyA2NC40OEwzNTguNTIgOS40QTE4LjggMTguOCAwIDAgMSAzNzQuODcgMGgxOC4yNGwtOTkuMzggMTY5LjA0TDI1NiAxMDQuNTVsLTM3Ljc0IDY0LjQ5eiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xOTguMTMgMCA5OC43NSAxNjkuMDQgMCAwaDE4LjI0YzYuOTIgMCAxMy4yMSAzLjc2IDE2LjM1IDkuMzlsNjQuMTYgMTEwLjE5TDE2My41NCA5LjM5QTE4LjggMTguOCAwIDAgMSAxNzkuODkgMHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgNTEyIDE3MCI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNNDI3LjcgMGMtMy4xIDAtNyAwLTEwIC42bC0xOC4zIDMyYzguMi01IDE4LjItNy42IDI4LjMtNy42IDMyLjcgMCA1OS44IDI3IDU5LjggNTkuNXMtMjcgNTkuNS01OS44IDU5LjUtNTkuMS0yNi4zLTU5LjctNTlsLTE5IDMyYTg0LjcgODQuNyAwIDAgMCAxNjMtMzIuNkE4NCA4NCAwIDAgMCA0MjcuNyAwTTE3MS4xIDg4LjNsMTQuNS0yNSAzMi43IDU1LjdMMjU2IDU0LjVsMzcuNyA2NC41TDM1OC41IDkuNEExOSAxOSAwIDAgMSAzNzUgMGgxOGwtOTkuNCAxNjktMzcuNy02NC40LTM3LjcgNjQuNHpNMTk4IDAgOTguOCAxNjkgMCAwaDE4LjJjNyAwIDEzLjMgMy44IDE2LjQgOS40bDY0LjIgMTEwLjJMMTYzLjUgOS40QTE5IDE5IDAgMCAxIDE4MCAweiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type VwoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** VWO, brand colour #BF3078. */
export function VwoLogo({ size = 48, variant = "icon", color = "currentColor", alt = "VWO", style, ...props }: VwoLogoProps) {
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

export default VwoLogo;
