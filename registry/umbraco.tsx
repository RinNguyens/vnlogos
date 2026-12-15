// Umbraco logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMzNTQ0YjEiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTAgMTEuOThBMTIgMTIgMCAxIDEgMTIgMjQgMTIgMTIgMCAwIDEgMCAxMS45OG0xMS43NiA0LjExYTEyIDEyIDAgMCAxLTIuNzgtLjI1IDIuMSAyLjEgMCAwIDEtMS41MS0xLjIycS0uNDEtLjk0LS40LTIuOUExOCAxOCAwIDAgMSA3LjIgOS43cS4xMi0uOTkuMjQtMS42M2wuMDgtLjQyVjcuNmEuMjQuMjQgMCAwIDAtLjItLjI0bC0xLjU1LS4yNGgtLjAzYS4yNC4yNCAwIDAgMC0uMjMuMThsLS4xLjQxYy0uMDguNDYtLjE2LjktLjI1IDEuNTVhMjAgMjAgMCAwIDAtLjE4IDIuMTIgMTEgMTEgMCAwIDAgMCAxLjQ5cS4wNSAxLjk3LjY3IDMuMTUuNjMgMS4xOCAyLjExIDEuNyAxLjQ4LjUxIDQuMTQuNWguMjJxMi42NS4wMSA0LjEzLS41IDEuNDgtLjUyIDIuMS0xLjd0LjY4LTMuMTRhMTEgMTEgMCAwIDAgMC0xLjQ5IDIwIDIwIDAgMCAwLS4xOC0yLjEyIDMwIDMwIDAgMCAwLS4yNi0xLjU1bC0uMDktLjRhLjI0LjI0IDAgMCAwLS4yMy0uMmgtLjA0bC0xLjU1LjI1YS4yNC4yNCAwIDAgMC0uMi4yM3YuMDRsLjA4LjQycS4xMi42NS4yMyAxLjYzYTE5IDE5IDAgMCAxIC4xMyAyLjA0cS4wMiAxLjk1LS40IDIuOWEyLjEgMi4xIDAgMCAxLTEuNSAxLjIyIDEyIDEyIDAgMCAxLTIuNzcuMjRaIi8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM0YjVhYzkiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTAgMTEuOThBMTIgMTIgMCAxIDEgMTIgMjQgMTIgMTIgMCAwIDEgMCAxMS45OG0xMS43NiA0LjExYTEyIDEyIDAgMCAxLTIuNzgtLjI1IDIuMSAyLjEgMCAwIDEtMS41MS0xLjIycS0uNDEtLjk0LS40LTIuOUExOCAxOCAwIDAgMSA3LjIgOS43cS4xMi0uOTkuMjQtMS42M2wuMDgtLjQyVjcuNmEuMjQuMjQgMCAwIDAtLjItLjI0bC0xLjU1LS4yNGgtLjAzYS4yNC4yNCAwIDAgMC0uMjMuMThsLS4xLjQxYy0uMDguNDYtLjE2LjktLjI1IDEuNTVhMjAgMjAgMCAwIDAtLjE4IDIuMTIgMTEgMTEgMCAwIDAgMCAxLjQ5cS4wNSAxLjk3LjY3IDMuMTUuNjMgMS4xOCAyLjExIDEuNyAxLjQ4LjUxIDQuMTQuNWguMjJxMi42NS4wMSA0LjEzLS41IDEuNDgtLjUyIDIuMS0xLjd0LjY4LTMuMTRhMTEgMTEgMCAwIDAgMC0xLjQ5IDIwIDIwIDAgMCAwLS4xOC0yLjEyIDMwIDMwIDAgMCAwLS4yNi0xLjU1bC0uMDktLjRhLjI0LjI0IDAgMCAwLS4yMy0uMmgtLjA0bC0xLjU1LjI1YS4yNC4yNCAwIDAgMC0uMi4yM3YuMDRsLjA4LjQycS4xMi42NS4yMyAxLjYzYTE5IDE5IDAgMCAxIC4xMyAyLjA0cS4wMiAxLjk1LS40IDIuOWEyLjEgMi4xIDAgMCAxLTEuNSAxLjIyIDEyIDEyIDAgMCAxLTIuNzcuMjRaIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCAxMS45OEExMiAxMiAwIDEgMSAxMiAyNCAxMiAxMiAwIDAgMSAwIDExLjk4bTExLjc2IDQuMTFhMTIgMTIgMCAwIDEtMi43OC0uMjUgMi4xIDIuMSAwIDAgMS0xLjUxLTEuMjJxLS40MS0uOTQtLjQtMi45QTE4IDE4IDAgMCAxIDcuMiA5LjdxLjEyLS45OS4yNC0xLjYzbC4wOC0uNDJWNy42YS4yNC4yNCAwIDAgMC0uMi0uMjRsLTEuNTUtLjI0aC0uMDNhLjI0LjI0IDAgMCAwLS4yMy4xOGwtLjEuNDFjLS4wOC40Ni0uMTYuOS0uMjUgMS41NWEyMCAyMCAwIDAgMC0uMTggMi4xMiAxMSAxMSAwIDAgMCAwIDEuNDlxLjA1IDEuOTcuNjcgMy4xNS42MyAxLjE4IDIuMTEgMS43IDEuNDguNTEgNC4xNC41aC4yMnEyLjY1LjAxIDQuMTMtLjUgMS40OC0uNTIgMi4xLTEuN3QuNjgtMy4xNGExMSAxMSAwIDAgMCAwLTEuNDkgMjAgMjAgMCAwIDAtLjE4LTIuMTIgMzAgMzAgMCAwIDAtLjI2LTEuNTVsLS4wOS0uNGEuMjQuMjQgMCAwIDAtLjIzLS4yaC0uMDRsLTEuNTUuMjVhLjI0LjI0IDAgMCAwLS4yLjIzdi4wNGwuMDguNDJxLjEyLjY1LjIzIDEuNjNhMTkgMTkgMCAwIDEgLjEzIDIuMDRxLjAyIDEuOTUtLjQgMi45YTIuMSAyLjEgMCAwIDEtMS41IDEuMjIgMTIgMTIgMCAwIDEtMi43Ny4yNFoiLz48L3N2Zz4K\") center / contain no-repeat";

export type UmbracoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Umbraco, brand colour #3544B1. */
export function UmbracoLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Umbraco", style, ...props }: UmbracoLogoProps) {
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

export default UmbracoLogo;
