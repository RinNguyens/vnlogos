// Okteto logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9Ii0wLjg0IC0wLjgyIDQxLjYzIDQxLjYzIj48dGl0bGU+T2t0ZXRvPC90aXRsZT48cGF0aCBkPSJNMjAgNDBjMTEuMDQ2IDAgMjAtOC45NTQgMjAtMjBTMzEuMDQ2IDAgMjAgMCAwIDguOTU0IDAgMjBzOC45NTQgMjAgMjAgMjBaIiBmaWxsPSIjMDBEMUNBIi8+PHBhdGggZD0iTTEzLjA0NCAyMGMwLTMuODA5IDMuMTQ3LTYuOTU3IDcuMTA1LTYuOTU3YTcuMTQzIDcuMTQzIDAgMCAxIDUuNTY4IDIuNjM2IDIuMjM2IDIuMjM2IDAgMSAwIDMuNDc0LTIuODE2IDExLjYxNSAxMS42MTUgMCAwIDAtOS4wNDItNC4yOTJjLTYuMzYgMC0xMS41NzcgNS4wODQtMTEuNTc3IDExLjQyOSAwIDYuMzQ1IDUuMjE3IDExLjQyOCAxMS41NzcgMTEuNDI4IDMuNjUyIDAgNi45Mi0xLjY3MyA5LjA0Mi00LjI5MWEyLjIzNiAyLjIzNiAwIDEgMC0zLjQ3NC0yLjgxNyA3LjE0MyA3LjE0MyAwIDAgMS01LjU2OCAyLjYzNmMtMy45NTggMC03LjEwNS0zLjE0OC03LjEwNS02Ljk1NloiIGZpbGw9IiMxQTI2M0UiLz48cGF0aCBkPSJNMjkuMTkzIDIyLjIzNmEyLjIzNiAyLjIzNiAwIDEgMCAwLTQuNDcyIDIuMjM2IDIuMjM2IDAgMCAwIDAgNC40NzJaIiBmaWxsPSIjMUEyNjNFIi8+PC9zdmc+";

export type OktetoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Okteto, brand colour #00D1CA. */
export function OktetoLogo({ size = 48, alt = "Okteto", style, ...props }: OktetoLogoProps) {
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

export default OktetoLogo;
