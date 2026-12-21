// Google Voice logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCAxOTIgMTkyIj48dGl0bGU+R29vZ2xlIFZvaWNlPC90aXRsZT48ZyBjbGlwLXBhdGg9InVybCgjZ29vZ2xlLXZvaWNlLWQpIj48cGF0aCBmaWxsPSIjMDBhZjU3IiBkPSJNMjIgNDlhMjAgMjAgMCAwIDEgMjguMS4xbDEzIDEzYTE2IDE2IDAgMCAxIDAgMjIuN2wtNC42IDQuN2ExMiAxMiAwIDAgMCAwIDE3bDI1IDI1YTEyIDEyIDAgMCAwIDE3IDBsNC43LTQuN2ExNiAxNiAwIDAgMSAyMi42IDBsMTUgMTVhMjAgMjAgMCAwIDEgLjIgMjguMmwtLjIuMi0uOC44YTQ1LjMgNDUuMyAwIDAgMS02My0xbC01Ny01N2E0NS4zIDQ1LjMgMCAwIDEtMS02M2wuOS0uOXoiLz48cGF0aCBmaWxsPSJ1cmwoI2dvb2dsZS12b2ljZS1jKSIgZD0iTTIyIDQ5YTIwIDIwIDAgMCAxIDI4LjEuMWwxMyAxM2ExNiAxNiAwIDAgMSAwIDIyLjdsLTQuNiA0LjdhMTIgMTIgMCAwIDAgMCAxN2wyNSAyNWExMiAxMiAwIDAgMCAxNyAwbDQuNy00LjdhMTYgMTYgMCAwIDEgMjIuNiAwbDE1IDE1YTIwIDIwIDAgMCAxIC4yIDI4LjJsLS4yLjItLjguOGE0NS4zIDQ1LjMgMCAwIDEtNjMtMWwtNTctNTdhNDUuMyA0NS4zIDAgMCAxLTEtNjNsLjktLjl6Ii8+PG1hc2sgaWQ9Imdvb2dsZS12b2ljZS1hIiB3aWR0aD0iMTAyIiBoZWlnaHQ9IjEwMiIgeD0iODIiIHk9IjgiIG1hc2tVbml0cz0idXNlclNwYWNlT25Vc2UiIHN0eWxlPSJtYXNrLXR5cGU6YWxwaGEiPjxyZWN0IHdpZHRoPSIxMDIiIGhlaWdodD0iMTAyIiB4PSI4MiIgeT0iOCIgZmlsbD0iI2ZmZiIgcng9IjEyIi8+PC9tYXNrPjxnIG1hc2s9InVybCgjZ29vZ2xlLXZvaWNlLWEpIj48Y2lyY2xlIGN4PSI5NiIgY3k9Ijk2IiByPSI4OCIgZmlsbD0idXJsKCNnb29nbGUtdm9pY2UtYikiLz48L2c+PC9nPjxkZWZzPjxyYWRpYWxHcmFkaWVudCBpZD0iZ29vZ2xlLXZvaWNlLWIiIGN4PSIwIiBjeT0iMCIgcj0iMSIgZ3JhZGllbnRUcmFuc2Zvcm09InRyYW5zbGF0ZSg4MyAxMTApc2NhbGUoOTkuNSkiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9Ii4yIiBzdG9wLWNvbG9yPSIjNzhjOWZmIi8+PHN0b3Agb2Zmc2V0PSIuOCIgc3RvcC1jb2xvcj0iIzYwZDY3MyIvPjwvcmFkaWFsR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJnb29nbGUtdm9pY2UtYyIgeDE9IjYwIiB4Mj0iMTEwLjUiIHkxPSIxMzQiIHkyPSI4My41IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agc3RvcC1jb2xvcj0iIzc4YzlmZiIgc3RvcC1vcGFjaXR5PSIwIi8+PHN0b3Agb2Zmc2V0PSIuOCIgc3RvcC1jb2xvcj0iIzc4YzlmZiIvPjwvbGluZWFyR3JhZGllbnQ+PGNsaXBQYXRoIGlkPSJnb29nbGUtdm9pY2UtZCI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTggOGgxNzZ2MTc2SDh6Ii8+PC9jbGlwUGF0aD48L2RlZnM+PC9zdmc+Cg==";

export type GoogleVoiceLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Google Voice, brand colour #00AF57. */
export function GoogleVoiceLogo({ size = 48, alt = "Google Voice", style, ...props }: GoogleVoiceLogoProps) {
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

export default GoogleVoiceLogo;
