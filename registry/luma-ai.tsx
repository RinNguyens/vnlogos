// Luma AI logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjMuNTQgMS41IDI0LjkyIDI5Ij48dGl0bGU+THVtYSBBSTwvdGl0bGU+PGcgZmlsbD0iIzAwMCIgZmlsbC1vcGFjaXR5PSIuMyIgY2xpcC1wYXRoPSJ1cmwoI2x1bWEtYWktYSkiPjxwYXRoIGQ9Ik00LjEgOS4wMyAxNiAyLjA3djI3Ljg2TDQuMSAyMi45N3oiIHN0eWxlPSJtaXgtYmxlbmQtbW9kZTpzY3JlZW4iLz48cGF0aCBkPSJNMTYgMjkuOTMgNC4xIDIyLjk3IDE2IDE2bDExLjkgNi45N3oiIHN0eWxlPSJtaXgtYmxlbmQtbW9kZTpzY3JlZW4iLz48cGF0aCBkPSJNMTYgMjkuOTMgNC4xIDIyLjk3IDE2IDE2bDExLjkgNi45N3oiIHN0eWxlPSJtaXgtYmxlbmQtbW9kZTpzY3JlZW4iLz48cGF0aCBkPSJNNC4xIDkuMDMgMTYgMi4wN3YyNy44Nkw0LjEgMjIuOTd6IiBzdHlsZT0ibWl4LWJsZW5kLW1vZGU6c2NyZWVuIi8+PHBhdGggZD0iTTE2IDI5LjkzIDQuMSAyMi45NyAxNiAxNmwxMS45IDYuOTd6IiBzdHlsZT0ibWl4LWJsZW5kLW1vZGU6c2NyZWVuIi8+PHBhdGggZD0iTTQuMSA5LjAzIDE2IDIuMDd2MjcuODZMNC4xIDIyLjk3eiIgc3R5bGU9Im1peC1ibGVuZC1tb2RlOnNjcmVlbiIvPjwvZz48ZGVmcz48Y2xpcFBhdGggaWQ9Imx1bWEtYWktYSI+PHBhdGggZmlsbD0iIzAwMCIgZD0iTTQgMmgyNHYyOEg0eiIvPjwvY2xpcFBhdGg+PC9kZWZzPjwvc3ZnPgo=";

export type LumaAiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Luma AI, brand colour #000000. */
export function LumaAiLogo({ size = 48, alt = "Luma AI", style, ...props }: LumaAiLogoProps) {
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

export default LumaAiLogo;
