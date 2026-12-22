// Ethena logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCAzOTAgMzkwIj48ZyBjbGlwLXBhdGg9InVybCgjZXRoZW5hLWNsaXAwXzExNjdfNTU5OSkiPjxyZWN0IHdpZHRoPSIzOTAiIGhlaWdodD0iMzkwIiBmaWxsPSJ1cmwoI2V0aGVuYS1wYWludDBfbGluZWFyXzExNjdfNTU5OSkiIHJ4PSIxOTUiLz48ZyBjbGlwLXBhdGg9InVybCgjZXRoZW5hLWNsaXAxXzExNjdfNTU5OSkiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0yODEgMTEwdjU4LjdoLTE5VjEyOWgtODVsNTYuOSA2NS44LTU2LjkgNjUuN2g4NVYyMjFoMTl2NTguOEgxNTEuOGwtNzIuMi04NSA3Mi4yLTg0Ljl6bS0xNzYuNCA4NC45IDUxLjYgNjAuNiA1Mi40LTYwLjYtNTIuNC02MC43eiIvPjxyZWN0IHdpZHRoPSIzODIuMiIgaGVpZ2h0PSIzODIuMiIgeD0iMy43IiB5PSIzLjciIHN0cm9rZT0idXJsKCNldGhlbmEtcGFpbnQxX3JhZGlhbF8xMTY3XzU1OTkpIiBzdHJva2Utd2lkdGg9IjcuOCIgcng9IjE5MS4xIi8+PC9nPjwvZz48ZGVmcz48Y2xpcFBhdGggaWQ9ImV0aGVuYS1jbGlwMF8xMTY3XzU1OTkiPjxyZWN0IHdpZHRoPSIzOTAiIGhlaWdodD0iMzkwIiBmaWxsPSIjZmZmIiByeD0iMTk1Ii8+PC9jbGlwUGF0aD48Y2xpcFBhdGggaWQ9ImV0aGVuYS1jbGlwMV8xMTY3XzU1OTkiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0wIDBoMzkwdjM5MEgweiIvPjwvY2xpcFBhdGg+PHJhZGlhbEdyYWRpZW50IGlkPSJldGhlbmEtcGFpbnQxX3JhZGlhbF8xMTY3XzU1OTkiIGN4PSIwIiBjeT0iMCIgcj0iMSIgZ3JhZGllbnRUcmFuc2Zvcm09InJvdGF0ZSgxMzUgMTYxLjYgOTMuNylzY2FsZSg0MDkuMTUyKSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiNmZmYiIHN0b3Atb3BhY2l0eT0iMCIvPjxzdG9wIG9mZnNldD0iLjUiIHN0b3AtY29sb3I9IiNmZmYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNmZmYiIHN0b3Atb3BhY2l0eT0iMCIvPjwvcmFkaWFsR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJldGhlbmEtcGFpbnQwX2xpbmVhcl8xMTY3XzU1OTkiIHgxPSIxOTUiIHgyPSIxOTUiIHkxPSItNzUuNCIgeTI9IjQ3Ni43IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agc3RvcC1jb2xvcj0iIzA0MDQwNCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzNkNDc1YSIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjwvc3ZnPgo=";

export type EthenaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Ethena, brand colour #1E1E1E. */
export function EthenaLogo({ size = 48, alt = "Ethena", style, ...props }: EthenaLogoProps) {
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

export default EthenaLogo;
