// Raycast logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZjYzNjMiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTYuMDA0IDE1LjQ5MnYyLjUwNEwwIDExLjk5MmwxLjI1OC0xLjI0OVptMi41MDQgMi41MDRINi4wMDRMMTIuMDA4IDI0bDEuMjUzLTEuMjUzem0xNC4yNC00Ljc0N0wyNCAxMS45OTcgMTIuMDAzIDAgMTAuNzUgMS4yNTEgMTUuNDkxIDZoLTIuODY1TDkuMzE3IDIuNjkyIDguMDY1IDMuOTQ0bDIuMDYgMi4wNkg4LjY5MXY5LjMxSDE4di0xLjQzMmwyLjA2IDIuMDYgMS4yNTItMS4yNTJMMTggMTEuMzdWOC41MDZaTTYuNjMgNS4zNzIgNS4zOCA2LjYyNWwxLjM0MiAxLjM0MyAxLjI1MS0xLjI1M1ptMTAuNjU1IDEwLjY1NS0xLjI0NyAxLjI1MSAxLjM0MiAxLjM0MyAxLjI1My0xLjI1MXpNMy45NDQgOC4wNTkgMi42OTIgOS4zMWwzLjMxMiAzLjMxNHYtMi41MDZ6bTkuOTM2IDkuOTM3aC0yLjUwNGwzLjMxNCAzLjMxMiAxLjI1LTEuMjUyeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNiAxNS41VjE4bC02LTYgMS4yNi0xLjI2Wk04LjUgMThINmw2IDYgMS4yNi0xLjI1em0xNC4yNS00Ljc1TDI0IDEyIDEyIDBsLTEuMjUgMS4yNUwxNS40OSA2aC0yLjg2TDkuMzIgMi43IDguMDYgMy45MyAxMC4xMyA2SDguN3Y5LjMxSDE4di0xLjQzbDIuMDYgMi4wNiAxLjI1LTEuMjVMMTggMTEuMzdWOC41MVpNNi42MyA1LjM3IDUuMzggNi42MmwxLjM0IDEuMzUgMS4yNS0xLjI1Wm0xMC42NSAxMC42Ni0xLjI0IDEuMjUgMS4zNCAxLjM0IDEuMjUtMS4yNXpNMy45NCA4LjA2IDIuNyA5LjMgNiAxMi42MnYtMi41ek0xMy44OCAxOGgtMi41bDMuMzEgMy4zIDEuMjUtMS4yNHoiLz48L3N2Zz4K\") center / contain no-repeat";

export type RaycastLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Raycast, brand colour #FF6363. */
export function RaycastLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Raycast", style, ...props }: RaycastLogoProps) {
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

export default RaycastLogo;
