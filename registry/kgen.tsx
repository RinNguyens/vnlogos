// KGeN logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0wLjMgMC4zIDI0OS41IDI0OS41Ij48ZGVmcz48Y2xpcFBhdGggaWQ9ImtnZW4tYyI+PGNpcmNsZSBjeD0iMTI0LjUiIGN5PSIxMjUiIHI9IjEyNC44Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGNpcmNsZSBjeD0iMTI0LjUiIGN5PSIxMjUiIHI9IjEyNC44IiBmaWxsPSIjMWYzMzM4Ii8+PGcgY2xpcC1wYXRoPSJ1cmwoI2tnZW4tYykiPjxwYXRoIGZpbGw9IiM4Y2ZmMDUiIGQ9Im03NiA3NS40LS41LjR2MzAuOWwuNS40Yy41LjQgMi4yLjQgMTMgLjQgMTIgMCAxMi4zIDAgMTIuOC0uNXMuNS0uOC41LTE1LjdjMC0xNSAwLTE1LjMtLjUtMTUuOHMtLjktLjUtMTIuOS0uNWMtMTAuNyAwLTEyLjQgMC0xMi45LjRtODAuOSAwLTIgMS42LTIuMiAxLjhhMjE3IDIxNyAwIDAgMC0xMSA5LjggMzU3IDM1NyAwIDAgMC0xNi42IDE1LjNjLS40LjYtMS4zIDEuOC0yIDIuNGwtMTAuOCA5LjUtMy41IDMuMmE0NSA0NSAwIDAgMC01LjggNS41cS0uNiAxIDIuOSAzLjhsNC41IDRjMy4xIDIuOSA4IDcuMiA4LjggNy44IDEuNCAxIDUuMiA0LjggNiA2IC40LjYgMS42IDEuOSAyLjcgMi44bDcgNi40IDExLjMgMTAgNy45IDdjMi45IDIuNiAyLjEgMi40IDExIDIuNGg3LjlsLjUtLjZjLjUtLjcuNS0xIC41LTguMiAwLTguOC4xLTguNC0zLjMtMTEuM2wtNC4yLTMuN2EyNTMgMjUzIDAgMCAwLTEyLTEwLjcgMjc5IDI3OSAwIDAgMC0xMS45LTEwLjdsLTMuMi0zYy0xLjctMS41LTEuNi0xLjguOS00bDYuNy02LjEgMTEuNy0xMC40IDguOC03LjkgMy44LTMuM2MyLjktMi42IDIuNy0yIDIuNy0xMC45di03LjdsLS42LS42LS42LS42aC03LjZjLTYuMyAwLTcuNyAwLTguMy40bS04MSA2Ni4zYy0uNC40LS40IDItLjQgMTYuNXYxNmwuNS40Yy41LjMgMi4yLjQgMTMgLjQgMTIgMCAxMi4zIDAgMTIuOC0uNXMuNS0uOC41LTE2LjQgMC0xNS44LS41LTE2LjNjLS44LS44LTI1LjItLjgtMjUuOS0uMSIvPjwvZz48L3N2Zz4K";

export type KgenLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** KGeN, brand colour #1F3338. */
export function KgenLogo({ size = 48, alt = "KGeN", style, ...props }: KgenLogoProps) {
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

export default KgenLogo;
