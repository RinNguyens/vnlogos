// Spack logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48cGF0aCBmaWxsPSIjMGYzYTgwIiBkPSJtNzMuMiA0LjYgNTAuMiA1MC4yYTEyLjk3IDEyLjk3IDAgMCAxIDAgMTguNGwtNTAuMiA1MC4yYTEyLjk3IDEyLjk3IDAgMCAxLTE4LjQgMEw0LjYgNzMuMmExMi45NyAxMi45NyAwIDAgMSAwLTE4LjRMNTQuOCA0LjZhMTIuOTcgMTIuOTcgMCAwIDEgMTguNCAwIi8+PHBhdGggZmlsbD0iI2ZmYTYwMCIgZD0ibTQ4LjU5IDMyLjM5LTguMzQgOS4yNi0yLjYtMi4zNC01LjQ2IDEzLjkyIDEzLjI3LTYuOS0yLjYtMi4zNCA4LjMzLTkuMjVhMTMgMTMgMCAwIDEtMi42LTIuMzVtOC4xNiA0LjQ4di4xN2wuMTQtLjE1em0zLjUgNC4xLTMuNSAzLjg5djMyLjk3aC0zLjVsNS4yNSAxNCA1LjI1LTE0aC0zLjV6TTU4LjUgMTRjLTUuNTQgMC0xMCA0LjQ2LTEwIDEwYTEwIDEwIDAgMCAwIDExLjA1IDkuOTNsLjcyLS44cS4yNC4yNS41LjQ4YTEyLjk2IDEyLjk2IDAgMCAxIC4xLTE5LjMxIDEwIDEwIDAgMCAwLTIuMzctLjNNMjQgNTRjLTUuNTQgMC0xMCA0LjQ2LTEwIDEwczQuNDYgMTAgMTAgMTAgMTAtNC40NiAxMC0xMC00LjQ2LTEwLTEwLTEwbTEwLjMzIDE3Ljg2YTEzIDEzIDAgMCAxLTIuNDcgMi40N2wxMC45MyAxMC45NC0yLjQ3IDIuNDcgMTMuNiA2LjE5LTYuMTgtMTMuNjEtMi40NyAyLjQ3ek02NCA5NGMtNS41NCAwLTEwIDQuNDYtMTAgMTBzNC40NiAxMCAxMCAxMCAxMC00LjQ2IDEwLTEwLTQuNDYtMTAtMTAtMTAiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTA0IDU0Yy01LjU0IDAtMTAgNC40Ni0xMCAxMHM0LjQ2IDEwIDEwIDEwIDEwLTQuNDYgMTAtMTAtNC40Ni0xMC0xMC0xME02Ny43NSAzNi44N3Y0MC45NWgtMy41bDUuMjUgMTQgNS4yNS0xNGgtMy41VjM2Ljg3YTEzIDEzIDAgMCAxLTEuNzUuMTMgMTMgMTMgMCAwIDEtMS43NS0uMTNtMjUuOTIgMzQuOTlMODIuNzMgODIuNzlsLTIuNDctMi40Ny02LjE5IDEzLjYgMTMuNjEtNi4xOC0yLjQ3LTIuNDcgMTAuOTQtMTAuOTRhMTMgMTMgMCAwIDEtMi40OC0yLjQ3TTc5LjQxIDMyLjM5YTEzIDEzIDAgMCAxLTIuNiAyLjM1bDguMzQgOS4yNS0yLjYgMi4zNCAxMy4yNyA2LjktNS40Ny0xMy45Mi0yLjYgMi4zNHptLTE5LjE0Ljc0LTE2LjMgMTguMS0yLjYtMi4zMy01LjQ3IDEzLjkgMTMuMjctNi45LTIuNi0yLjMzIDE2LjQ5LTE4LjMxYTEzIDEzIDAgMCAxLTIuOC0yLjE0TTY5LjUgMTRjLTUuNTQgMC0xMCA0LjQ2LTEwIDEwczQuNDYgMTAgMTAgMTAgMTAtNC40NiAxMC0xMC00LjQ2LTEwLTEwLTEwIi8+PC9zdmc+Cg==";

export type SpackLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Spack, brand colour #0F3A80. */
export function SpackLogo({ size = 48, alt = "Spack", style, ...props }: SpackLogoProps) {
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

export default SpackLogo;
