// Proxmox logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0yLjExIDYuNCAxMzMuMjIgMTE2LjE5Ij48dGl0bGU+UHJveG1veDwvdGl0bGU+PGcgZm9udC1mYW1pbHk9IkhlbGlvbiIgbGV0dGVyLXNwYWNpbmc9IjAiIHdvcmQtc3BhY2luZz0iMCI+PGcgZm9udC1zaXplPSIxNDQiIHN0eWxlPSJsaW5lLWhlaWdodDoxMjUlOy1pbmtzY2FwZS1mb250LXNwZWNpZmljYXRpb246SGVsaW9uIiB0cmFuc2Zvcm09Im1hdHJpeCgtLjIyMjQ3IDAgMCAuMjIyNDcgMTI1Ljk3IDEwLjUyKSI+PHBhdGggZD0ibTI3Ni4zIDIyNi42MiAxOTAuNi0yMDkuNkE4MiA4MiAwIDAgMCA0NDEuMDUtLjRhODEgODEgMCAwIDAtMzEuNjktNi40NXEtMTcuOTkuMTMtMzIuOTYgNy4xMmE4MSA4MSAwIDAgMC0yNi4wMiAxOS4ybC03NC4wOSA4MC45MS03My42LTgwLjkxQTg1IDg1IDAgMCAwIDE3Ni4wNy4yNmE3OSA3OSAwIDAgMC0zMi44NC03LjEyIDgxIDgxIDAgMCAwLTMxLjY4IDYuNDVBODIgODIgMCAwIDAgODUuNyAxNy4wMnoiLz48L2c+PGcgZm9udC1zaXplPSIxNDQiIHN0eWxlPSJsaW5lLWhlaWdodDoxMjUlOy1pbmtzY2FwZS1mb250LXNwZWNpZmljYXRpb246SGVsaW9uIiB0cmFuc2Zvcm09Im1hdHJpeCguMjIyNDcgMCAwIC0uMjIyNDcgMy4wMyAxMTguNDgpIj48cGF0aCBkPSJtMjc2LjMgMjI2LjYyIDE5MC42LTIwOS42QTgyIDgyIDAgMCAwIDQ0MS4wNS0uNGE4MSA4MSAwIDAgMC0zMS42OS02LjQ1cS0xNy45OS4xMy0zMi45NiA3LjEyYTgxIDgxIDAgMCAwLTI2LjAyIDE5LjJsLTc0LjA5IDgwLjkxLTczLjYtODAuOTFBODUgODUgMCAwIDAgMTc2LjA3LjI2YTc5IDc5IDAgMCAwLTMyLjg0LTcuMTIgODEgODEgMCAwIDAtMzEuNjggNi40NUE4MiA4MiAwIDAgMCA4NS43IDE3LjAyeiIvPjwvZz48cGF0aCBmaWxsPSIjZTU3MDAwIiBkPSJtMTUuMjMgMTAzNi4zNi02Ljg2LTcuNTJxLS42LS42NC0xLjM5LTFhNC4xIDQuMSAwIDAgMC0zLjM4LS4wNHEtLjc2LjMzLTEuMzUuOTFsNi45NyA3LjY1LTYuOTcgNy42NWE0LjIgNC4yIDAgMCAwIDYuMTItLjF6bTEuNTQgMCA2Ljg2LTcuNTJxLjYtLjY0IDEuMzktMWE0LjEgNC4xIDAgMCAxIDMuMzgtLjA0cS43Ni4zMyAxLjM1LjkxbC02Ljk3IDcuNjUgNi45NyA3LjY1YTQuMiA0LjIgMCAwIDEtNi4xMi0uMXoiIGZvbnQtc2l6ZT0iMTA1OS42MSIgc3R5bGU9ImxpbmUtaGVpZ2h0OjEyNSU7LWlua3NjYXBlLWZvbnQtc3BlY2lmaWNhdGlvbjpIZWxpb24iIHRyYW5zZm9ybT0idHJhbnNsYXRlKC05Ljk5IC00NzYwLjQyKXNjYWxlKDQuNjU1NjMpIi8+PC9nPjwvc3ZnPgo=";

export type ProxmoxLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Proxmox, brand colour #E57000. */
export function ProxmoxLogo({ size = 48, alt = "Proxmox", style, ...props }: ProxmoxLogoProps) {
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

export default ProxmoxLogo;
