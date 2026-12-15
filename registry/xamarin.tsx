// Xamarin logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyOCI+PHBhdGggZmlsbD0iIzM0OThkYiIgZD0iTTczLjg3IDBBMjAuMyAyMC4zIDAgMCAwIDU2LjcgOS45M0wyLjU3IDEwMy45NmEyMC41IDIwLjUgMCAwIDAgMCAxOS44Nmw1NC4xMyA5NC4wM2EyMC4zIDIwLjMgMCAwIDAgMTcuMTcgOS45M2gxMDguMjZhMjAuMyAyMC4zIDAgMCAwIDE3LjE3LTkuOTNsNTQuMTMtOTQuMDNjMy40My02IDMuNDMtMTMuODUgMC0xOS44NkwxOTkuMyA5LjkzQTIwLjMgMjAuMyAwIDAgMCAxODIuMTMgMHptLjk4IDU1LjAxaDE5LjEzYTIuNSAyLjUgMCAwIDEgMi4wNCAxLjIybDMxLjY4IDU2LjQ1cS4yNC40My4zLjkuMDYtLjQ3LjMtLjlsMzEuNi01Ni40NmEyLjUgMi41IDAgMCAxIDIuMTItMS4yaDE4LjY4YzEuNjUgMCAyLjg5IDIuMDkgMi4xMSAzLjU1TDE1MS45IDExMy45bDMwLjkyIDU1LjI0Yy44NSAxLjQ3LS40MiAzLjY1LTIuMTEgMy42NGgtMTguNjhhMi41IDIuNSAwIDAgMS0yLjEyLTEuM2wtMzEuNi01Ni40NGEyIDIgMCAwIDEtLjMtLjkxIDIgMiAwIDAgMS0uMy45bC0zMS42OCA1Ni40NmEyLjUgMi41IDAgMCAxLTIuMDQgMS4yOUg3NS4zYy0xLjcuMDEtMi45Ni0yLjE3LTIuMTEtMy42NGwzMC45Mi01NS4yNC0zMC45Mi01NS4zMmMtLjc1LTEuMzMuMTYtMy4yNyAxLjY2LTMuNTYiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyOCI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNNzMuOSAwYy03IDAtMTMuNyA0LTE3LjIgMTBMMi42IDEwNGEyMCAyMCAwIDAgMCAwIDE5LjhsNTQuMSA5NGMzLjUgNiAxMC4zIDEwIDE3LjIgMTBIMTgyYzcgMCAxMy43LTQgMTcuMi0xMGw1NC4xLTk0YTIwIDIwIDAgMCAwIDAtMTkuOGwtNTQuMS05NEMxOTUuOCA0IDE4OSAwIDE4Mi4xIDB6bTEgNTVIOTRhMyAzIDAgMCAxIDIgMS4ybDMxLjcgNTYuNS4zLjkuMy0xIDMxLjYtNTYuNEEzIDMgMCAwIDEgMTYyIDU1aDE4LjdjMS42IDAgMi45IDIuMSAyLjEgMy42bC0zMSA1NS4zIDMxIDU1LjJjLjkgMS41LS40IDMuNy0yLjEgMy43SDE2MmEzIDMgMCAwIDEtMi4xLTEuM0wxMjguMyAxMTVsLS4zLS45LS4zIDFMOTYgMTcxLjRhMyAzIDAgMCAxLTIgMS4zSDc1LjNjLTEuNyAwLTMtMi4yLTIuMS0zLjdsMzEtNTUuMi0zMS01NS4zYy0uOC0xLjQuMS0zLjMgMS42LTMuNiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type XamarinLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Xamarin, brand colour #3498DB. */
export function XamarinLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Xamarin", style, ...props }: XamarinLogoProps) {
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

export default XamarinLogo;
