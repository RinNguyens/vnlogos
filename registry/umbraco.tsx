// Umbraco logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMzNTQ0YjEiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTAgMTEuOTgyQTEyIDEyIDAgMSAxIDEyIDI0IDEyIDEyIDAgMCAxIDAgMTEuOTgybTExLjc1NiA0LjExYTEyIDEyIDAgMCAxLTIuNzczLS4yNSAyLjEyIDIuMTIgMCAwIDEtMS41MTQtMS4yMThxLS40MS0uOTQzLS4zOTYtMi44OTVhMTggMTggMCAwIDEgLjEyNy0yLjA0cS4xMTgtLjk4OC4yMzYtMS42MjlsLjA4Mi0uNDI1di0uMDM4YS4yNDQuMjQ0IDAgMCAwLS4yMDEtLjIzNmwtMS41NDQtLjI0Nkg1Ljc0YS4yNC4yNCAwIDAgMC0uMjM1LjE4OSA3IDcgMCAwIDAtLjA4OS40MDljLS4wODguNDU1LS4xNy45LS4yNiAxLjU0OGEyMCAyMCAwIDAgMC0uMTc2IDIuMTIgMTEgMTEgMCAwIDAgMCAxLjQ4NnEuMDUgMS45NzcuNjc1IDMuMTU1LjYyNiAxLjE3OSAyLjEwNiAxLjY5NSAxLjQ4Mi41MTcgNC4xMzUuNTA2aC4yMnEyLjY1NS4wMSA0LjEzNC0uNTA2IDEuNDc4LS41MTggMi4xLTEuNjk1dC42NzgtMy4xNDdhMTEgMTEgMCAwIDAgMC0xLjQ4NSAyMCAyMCAwIDAgMC0uMTc2LTIuMTIxIDMwIDMwIDAgMCAwLS4yNi0xLjU0OCA3IDcgMCAwIDAtLjA4OC0uNDEuMjQuMjQgMCAwIDAtLjIzNi0uMTg4aC0uMDRsLTEuNTQ4LjI0MmEuMjM2LjIzNiAwIDAgMC0uMjAzLjIzNnYuMDM3bC4wODEuNDI2cS4xMTguNjQzLjIzNiAxLjYzYTE5IDE5IDAgMCAxIC4xMjYgMi4wMzlxLjAxOSAxLjk1LS4zOTYgMi44OTJhMi4xMiAyLjEyIDAgMCAxLTEuNTAyIDEuMjIgMTEuOCAxMS44IDAgMCAxLTIuNzY5LjI0N1oiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM0YjVhYzkiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTAgMTEuOTgyQTEyIDEyIDAgMSAxIDEyIDI0IDEyIDEyIDAgMCAxIDAgMTEuOTgybTExLjc1NiA0LjExYTEyIDEyIDAgMCAxLTIuNzczLS4yNSAyLjEyIDIuMTIgMCAwIDEtMS41MTQtMS4yMThxLS40MS0uOTQzLS4zOTYtMi44OTVhMTggMTggMCAwIDEgLjEyNy0yLjA0cS4xMTgtLjk4OC4yMzYtMS42MjlsLjA4Mi0uNDI1di0uMDM4YS4yNDQuMjQ0IDAgMCAwLS4yMDEtLjIzNmwtMS41NDQtLjI0Nkg1Ljc0YS4yNC4yNCAwIDAgMC0uMjM1LjE4OSA3IDcgMCAwIDAtLjA4OS40MDljLS4wODguNDU1LS4xNy45LS4yNiAxLjU0OGEyMCAyMCAwIDAgMC0uMTc2IDIuMTIgMTEgMTEgMCAwIDAgMCAxLjQ4NnEuMDUgMS45NzcuNjc1IDMuMTU1LjYyNiAxLjE3OSAyLjEwNiAxLjY5NSAxLjQ4Mi41MTcgNC4xMzUuNTA2aC4yMnEyLjY1NS4wMSA0LjEzNC0uNTA2IDEuNDc4LS41MTggMi4xLTEuNjk1dC42NzgtMy4xNDdhMTEgMTEgMCAwIDAgMC0xLjQ4NSAyMCAyMCAwIDAgMC0uMTc2LTIuMTIxIDMwIDMwIDAgMCAwLS4yNi0xLjU0OCA3IDcgMCAwIDAtLjA4OC0uNDEuMjQuMjQgMCAwIDAtLjIzNi0uMTg4aC0uMDRsLTEuNTQ4LjI0MmEuMjM2LjIzNiAwIDAgMC0uMjAzLjIzNnYuMDM3bC4wODEuNDI2cS4xMTguNjQzLjIzNiAxLjYzYTE5IDE5IDAgMCAxIC4xMjYgMi4wMzlxLjAxOSAxLjk1LS4zOTYgMi44OTJhMi4xMiAyLjEyIDAgMCAxLTEuNTAyIDEuMjIgMTEuOCAxMS44IDAgMCAxLTIuNzY5LjI0N1oiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCAxMS45ODJBMTIgMTIgMCAxIDEgMTIgMjQgMTIgMTIgMCAwIDEgMCAxMS45ODJtMTEuNzU2IDQuMTFhMTIgMTIgMCAwIDEtMi43NzMtLjI1IDIuMTIgMi4xMiAwIDAgMS0xLjUxNC0xLjIxOHEtLjQxLS45NDMtLjM5Ni0yLjg5NWExOCAxOCAwIDAgMSAuMTI3LTIuMDRxLjExOC0uOTg4LjIzNi0xLjYyOWwuMDgyLS40MjV2LS4wMzhhLjI0NC4yNDQgMCAwIDAtLjIwMS0uMjM2bC0xLjU0NC0uMjQ2SDUuNzRhLjI0LjI0IDAgMCAwLS4yMzUuMTg5IDcgNyAwIDAgMC0uMDg5LjQwOWMtLjA4OC40NTUtLjE3LjktLjI2IDEuNTQ4YTIwIDIwIDAgMCAwLS4xNzYgMi4xMiAxMSAxMSAwIDAgMCAwIDEuNDg2cS4wNSAxLjk3Ny42NzUgMy4xNTUuNjI2IDEuMTc5IDIuMTA2IDEuNjk1IDEuNDgyLjUxNyA0LjEzNS41MDZoLjIycTIuNjU1LjAxIDQuMTM0LS41MDYgMS40NzgtLjUxOCAyLjEtMS42OTV0LjY3OC0zLjE0N2ExMSAxMSAwIDAgMCAwLTEuNDg1IDIwIDIwIDAgMCAwLS4xNzYtMi4xMjEgMzAgMzAgMCAwIDAtLjI2LTEuNTQ4IDcgNyAwIDAgMC0uMDg4LS40MS4yNC4yNCAwIDAgMC0uMjM2LS4xODhoLS4wNGwtMS41NDguMjQyYS4yMzYuMjM2IDAgMCAwLS4yMDMuMjM2di4wMzdsLjA4MS40MjZxLjExOC42NDMuMjM2IDEuNjNhMTkgMTkgMCAwIDEgLjEyNiAyLjAzOXEuMDE5IDEuOTUtLjM5NiAyLjg5MmEyLjEyIDIuMTIgMCAwIDEtMS41MDIgMS4yMiAxMS44IDExLjggMCAwIDEtMi43NjkuMjQ3WiIvPjwvc3ZnPgo=\") center / contain no-repeat";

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
