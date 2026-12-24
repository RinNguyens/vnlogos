// SAP logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0xLjg0IC0xLjgxIDk0LjY1IDQ4LjYzIj48dGl0bGU+U0FQPC90aXRsZT48bGluZWFyR3JhZGllbnQgaWQ9InNhcC1hIiB4MT0iNDUuNDgiIHgyPSI0NS40OCIgeTI9IjQ1IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMDBhZWVmIi8+PHN0b3Agb2Zmc2V0PSIuMjEiIHN0b3AtY29sb3I9IiMwMDk3ZGMiLz48c3RvcCBvZmZzZXQ9Ii41MiIgc3RvcC1jb2xvcj0iIzAwN2NjNSIvPjxzdG9wIG9mZnNldD0iLjc5IiBzdG9wLWNvbG9yPSIjMDA2Y2I4Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMDA2NmIzIi8+PC9saW5lYXJHcmFkaWVudD48cGF0aCBmaWxsPSJ1cmwoI3NhcC1hKSIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMCA0NWg0NS45N2w0NS00NUgweiIgY2xpcC1ydWxlPSJldmVub2RkIi8+PHBhdGggZmlsbD0iI2ZmZiIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNNTMuOTggOUg0NWwuMDMgMjEuMTMtNy44Mi0yMS4xNGgtNy43NmwtNi42OCAxNy42NmMtLjctNC41LTUuMzUtNi4wNS05LTcuMi0yLjQyLS43OC00Ljk4LTEuOTItNC45NS0zLjE4LjAyLTEuMDQgMS4zNy0yIDQuMDUtMS44NSAxLjguMSAzLjM5LjI0IDYuNTUgMS43N2wzLjExLTUuNDJhMjQgMjQgMCAwIDAtMTAuMTQtMi40aC0uMDJjLTMuODEgMC02Ljk5IDEuMjQtOC45NiAzLjI3YTcuNiA3LjYgMCAwIDAtMi4xNCA1LjIyIDcgNyAwIDAgMCAzLjA4IDYuMjYgMjEgMjEgMCAwIDAgNi4wOSAyLjc4YzIuNDguNzcgNC41MSAxLjQ0IDQuNDkgMi44N3EtLjAzLjc5LS42IDEuNGMtLjYxLjYzLTEuNTYuODctMi44OC45LTIuNTQuMDUtNC40Mi0uMzUtNy40MS0yLjEybC0yLjc3IDUuNWMzIDEuNyA2LjE3IDIuNTUgOS43OCAyLjU1aC44MWMzLjE0LS4wNiA1LjctLjgyIDcuNzItMi40NWwuMzMtLjI4LS4zNCAxLjc1IDcuNTgtLjAyIDEuMzYtMy40OHEyLjE3Ljc1IDQuNzguNzYgMi41NC0uMDIgNC42Ny0uNzJMMzguOSAzNmwxMy42LjAxLjA0LTcuOTNoMi45YzYuOTkgMCAxMS4xMi0zLjU2IDExLjEyLTkuNTNDNjYuNTYgMTEuOSA2Mi41NCA5IDUzLjk4IDlNMzMuMyAyNy4wNmE4IDggMCAwIDEtMi44Ny0uNWwyLjg0LTguOTVoLjA1bDIuOCA4Ljk4cS0xLjI4LjQ2LTIuODIuNDdtMjEuMjItNS4xNGgtMS45N1YxNC43aDEuOTdjMi42MyAwIDQuNzMuODggNC43MyAzLjU2IDAgMi43OC0yLjEgMy42Ni00LjczIDMuNjYiIGNsaXAtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGZpbGw9Im5vbmUiIGQ9Ik0wIDBoOTJ2NDVIMHoiLz48L3N2Zz4K";

export type SapLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** SAP, brand colour #006CB8. */
export function SapLogo({ size = 48, alt = "SAP", style, ...props }: SapLogoProps) {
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

export default SapLogo;
