// Euler logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjEuMDIgMC41MiAxMzQuMyAxMzQuMyI+PGcgZmlsbD0ibm9uZSI+PHJlY3Qgd2lkdGg9IjEzNC4wOCIgaGVpZ2h0PSIxMzQuMDgiIHg9Ii45NiIgeT0iLjU0IiBmaWxsPSIjMDgxMzFmIiByeD0iNjcuMDQiLz48ZyBjbGlwLXBhdGg9InVybCgjZXVsZXItY2xpcDBfMTI3XzI2MTIpIj48cGF0aCBmaWxsPSIjZmY3ODI5IiBkPSJNOTUuOTIgNjkuNCA1Ni4zNyA5Mi4yMmE1LjcgNS43IDAgMSAwIDUuNzEgOS44OGwzOS41NC0yMi44M2E1LjcgNS43IDAgMSAwLTUuNy05Ljg5Ii8+PHBhdGggZmlsbD0iI2ZjYmYyMiIgZD0iTTY4LjU3IDYyLjEgMzguOSA3OS4yMmE1LjcgNS43IDAgMSAwIDUuNyA5Ljg5bDI5LjY2LTE3LjEzYTUuNyA1LjcgMCAxIDAtNS43LTkuODgiLz48cGF0aCBmaWxsPSIjMmFlNWI5IiBkPSJNNzUuOSAzNC43MiAzNi4zNiA1Ny41NWE1LjcgNS43IDAgMSAwIDUuNyA5LjlMODEuNjEgNDQuNmE1LjcgNS43IDAgMSAwLTUuNzEtOS44OSIvPjwvZz48ZGVmcz48Y2xpcFBhdGggaWQ9ImV1bGVyLWNsaXAwXzEyN18yNjEyIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMzMuMDkgMzEuODFoNzEuODF2NzEuNTRIMzMuMDl6Ii8+PC9jbGlwUGF0aD48L2RlZnM+PC9nPjwvc3ZnPgo=";

export type EulerLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Euler, brand colour #08131F. */
export function EulerLogo({ size = 48, alt = "Euler", style, ...props }: EulerLogoProps) {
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

export default EulerLogo;
