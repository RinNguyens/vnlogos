// Diners Club logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMDRjOTciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE2LjUwNiAxMS45ODJhNi4wMyA2LjAzIDAgMCAwLTMuODY2LTUuNjE4VjE3LjZhNi4wMjUgNi4wMjUgMCAwIDAgMy44NjYtNS42MThNOC4zMyAxNy41OThWNi4zNjVhNi4wMyA2LjAzIDAgMCAwLTMuODYzIDUuNjE3IDYuMDMgNi4wMyAwIDAgMCAzLjg2MyA1LjYxNm0yLjE1Ni0xNS4xMTNBOS40OTcgOS40OTcgMCAwIDAgLjk5IDExLjk4MmE5LjQ5NSA5LjQ5NSAwIDAgMCA5LjQ5NSA5LjQ5NCA5LjQ5NSA5LjQ5NSAwIDAgMCA5LjQ5Ni05LjQ5NCA5LjUgOS41IDAgMCAwLTkuNDk2LTkuNDk3Wm0tLjAyMyAxOS44ODhDNC43MjMgMjIuNCAwIDE3Ljc1IDAgMTIuMDkgMCA1LjkwNSA0LjcyMyAxLjYyNiAxMC40NjMgMS42MjdoMi42OUMxOC44MjIgMS42MjcgMjQgNS45MDMgMjQgMTIuMDljMCA1LjY1OC01LjE3NiAxMC4yODMtMTAuODQ4IDEwLjI4MyIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMDYzYzUiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE2LjUwNiAxMS45ODJhNi4wMyA2LjAzIDAgMCAwLTMuODY2LTUuNjE4VjE3LjZhNi4wMjUgNi4wMjUgMCAwIDAgMy44NjYtNS42MThNOC4zMyAxNy41OThWNi4zNjVhNi4wMyA2LjAzIDAgMCAwLTMuODYzIDUuNjE3IDYuMDMgNi4wMyAwIDAgMCAzLjg2MyA1LjYxNm0yLjE1Ni0xNS4xMTNBOS40OTcgOS40OTcgMCAwIDAgLjk5IDExLjk4MmE5LjQ5NSA5LjQ5NSAwIDAgMCA5LjQ5NSA5LjQ5NCA5LjQ5NSA5LjQ5NSAwIDAgMCA5LjQ5Ni05LjQ5NCA5LjUgOS41IDAgMCAwLTkuNDk2LTkuNDk3Wm0tLjAyMyAxOS44ODhDNC43MjMgMjIuNCAwIDE3Ljc1IDAgMTIuMDkgMCA1LjkwNSA0LjcyMyAxLjYyNiAxMC40NjMgMS42MjdoMi42OUMxOC44MjIgMS42MjcgMjQgNS45MDMgMjQgMTIuMDljMCA1LjY1OC01LjE3NiAxMC4yODMtMTAuODQ4IDEwLjI4MyIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTYuNTA2IDExLjk4MmE2LjAzIDYuMDMgMCAwIDAtMy44NjYtNS42MThWMTcuNmE2LjAyNSA2LjAyNSAwIDAgMCAzLjg2Ni01LjYxOE04LjMzIDE3LjU5OFY2LjM2NWE2LjAzIDYuMDMgMCAwIDAtMy44NjMgNS42MTcgNi4wMyA2LjAzIDAgMCAwIDMuODYzIDUuNjE2bTIuMTU2LTE1LjExM0E5LjQ5NyA5LjQ5NyAwIDAgMCAuOTkgMTEuOTgyYTkuNDk1IDkuNDk1IDAgMCAwIDkuNDk1IDkuNDk0IDkuNDk1IDkuNDk1IDAgMCAwIDkuNDk2LTkuNDk0IDkuNSA5LjUgMCAwIDAtOS40OTYtOS40OTdabS0uMDIzIDE5Ljg4OEM0LjcyMyAyMi40IDAgMTcuNzUgMCAxMi4wOSAwIDUuOTA1IDQuNzIzIDEuNjI2IDEwLjQ2MyAxLjYyN2gyLjY5QzE4LjgyMiAxLjYyNyAyNCA1LjkwMyAyNCAxMi4wOWMwIDUuNjU4LTUuMTc2IDEwLjI4My0xMC44NDggMTAuMjgzIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type DinersclubLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Diners Club, brand colour #004C97. */
export function DinersclubLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Diners Club", style, ...props }: DinersclubLogoProps) {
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

export default DinersclubLogo;
