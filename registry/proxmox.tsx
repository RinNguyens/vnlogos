// Proxmox logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0yLjExIDYuNCAxMzMuMjIgMTE2LjE5Ij48dGl0bGU+UHJveG1veDwvdGl0bGU+PGRlZnM+PGNsaXBQYXRoIGlkPSJwcm94bW94LWEiIGNsaXBQYXRoVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBmaWxsPSIjZTU3MDAwIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0yMTEuOTgtMjcxLjc0IDUzMi41MSAyNC40IDI3Ni4zIDIyNi42My00NC4yNC02OS41MnoiLz48L2NsaXBQYXRoPjwvZGVmcz48ZyBmb250LWZhbWlseT0iSGVsaW9uIiBsZXR0ZXItc3BhY2luZz0iMCIgd29yZC1zcGFjaW5nPSIwIj48ZyBjbGlwLXBhdGg9InVybCgjcHJveG1veC1hKSIgZm9udC1zaXplPSIxNDQiIHN0eWxlPSJsaW5lLWhlaWdodDoxMjUlOy1pbmtzY2FwZS1mb250LXNwZWNpZmljYXRpb246SGVsaW9uIiB0cmFuc2Zvcm09Im1hdHJpeCgtLjIyMjQ3IDAgMCAuMjIyNDcgMTI1Ljk3IDEwLjUyKSI+PHBhdGggZD0ibTI3Ni4zIDIyNi42MiAxOTAuNi0yMDkuNkE4MiA4MiAwIDAgMCA0NDEuMDUtLjRhODEgODEgMCAwIDAtMzEuNjktNi40NXEtMTcuOTkuMTMtMzIuOTYgNy4xMmE4MSA4MSAwIDAgMC0yNi4wMiAxOS4ybC03NC4wOSA4MC45MS03My42LTgwLjkxQTg1IDg1IDAgMCAwIDE3Ni4wNy4yNmE3OSA3OSAwIDAgMC0zMi44NC03LjEyIDgxIDgxIDAgMCAwLTMxLjY4IDYuNDVBODIgODIgMCAwIDAgODUuNyAxNy4wMnoiLz48L2c+PGcgY2xpcC1wYXRoPSJ1cmwoI3Byb3htb3gtYSkiIGZvbnQtc2l6ZT0iMTQ0IiBzdHlsZT0ibGluZS1oZWlnaHQ6MTI1JTstaW5rc2NhcGUtZm9udC1zcGVjaWZpY2F0aW9uOkhlbGlvbiIgdHJhbnNmb3JtPSJtYXRyaXgoLjIyMjQ3IDAgMCAtLjIyMjQ3IDMuMDMgMTE4LjQ4KSI+PHBhdGggZD0ibTI3Ni4zIDIyNi42MiAxOTAuNi0yMDkuNkE4MiA4MiAwIDAgMCA0NDEuMDUtLjRhODEgODEgMCAwIDAtMzEuNjktNi40NXEtMTcuOTkuMTMtMzIuOTYgNy4xMmE4MSA4MSAwIDAgMC0yNi4wMiAxOS4ybC03NC4wOSA4MC45MS03My42LTgwLjkxQTg1IDg1IDAgMCAwIDE3Ni4wNy4yNmE3OSA3OSAwIDAgMC0zMi44NC03LjEyIDgxIDgxIDAgMCAwLTMxLjY4IDYuNDVBODIgODIgMCAwIDAgODUuNyAxNy4wMnoiLz48L2c+PHBhdGggZmlsbD0iI2U1NzAwMCIgZD0ibTE1LjIzIDEwMzYuMzYtNi44Ni03LjUycS0uNi0uNjQtMS4zOS0xYTQuMSA0LjEgMCAwIDAtMy4zOC0uMDRxLS43Ni4zMy0xLjM1LjkxbDYuOTcgNy42NS02Ljk3IDcuNjVhNC4yIDQuMiAwIDAgMCA2LjEyLS4xem0xLjU0IDAgNi44Ni03LjUycS42LS42NCAxLjM5LTFhNC4xIDQuMSAwIDAgMSAzLjM4LS4wNHEuNzYuMzMgMS4zNS45MWwtNi45NyA3LjY1IDYuOTcgNy42NWE0LjIgNC4yIDAgMCAxLTYuMTItLjF6IiBmb250LXNpemU9IjEwNTkuNjEiIHN0eWxlPSJsaW5lLWhlaWdodDoxMjUlOy1pbmtzY2FwZS1mb250LXNwZWNpZmljYXRpb246SGVsaW9uIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtOS45OSAtNDc2MC40MilzY2FsZSg0LjY1NTYzKSIvPjwvZz48L3N2Zz4K";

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
