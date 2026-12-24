// iCloud logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2aWV3Qm94PSItMS4yNSAtMC44NSA4Mi41NiA1NC4xOCI+PHRpdGxlPmlDbG91ZDwvdGl0bGU+PGRlZnM+PGxpbmVhckdyYWRpZW50IHhsaW5rOmhyZWY9IiNpY2xvdWQtYSIgaWQ9ImljbG91ZC1iIiB4MT0iLTEwOC45IiB4Mj0iLTExMzcuMiIgeTE9IjIxMjQuODMiIHkyPSIyMTEwLjY1IiBncmFkaWVudFRyYW5zZm9ybT0idHJhbnNsYXRlKDg4LjM3IC0xMjguMDMpc2NhbGUoLjA3NzQpIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSIvPjxsaW5lYXJHcmFkaWVudCBpZD0iaWNsb3VkLWEiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzNlODJmNCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzkzZGNmNyIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9InVybCgjaWNsb3VkLWIpIiBkPSJNNDUuODYuNzVhMjEuNSAyMS41IDAgMCAwLTE4LjczIDExLjAxIDEyIDEyIDAgMCAwLTUuMTUtMS4xOSAxMS44IDExLjggMCAwIDAtMTEuNjMgOS45MiAxNi4zIDE2LjMgMCAwIDAtOS45NyAxNSAxNi4yNiAxNi4yNiAwIDAgMCAxNi4yNiAxNi4yMyAxNiAxNiAwIDAgMCAyLjA0LS4xNWg0NS4xOWExNS4xMyAxNS4yIDAgMCAwIC43MS4wNCAxNS4xMyAxNS4yIDAgMCAwIC42OC0uMDRoMS4wOHYtLjA4QTE1LjEzIDE1LjIgMCAwIDAgNzkuNyAzNi40MXYtLjAzYTE1LjEzIDE1LjIgMCAwIDAtMTIuMzEtMTQuOUEyMS41IDIxLjUgMCAwIDAgNDUuODYuNzUiLz48L3N2Zz4K";

export type IcloudLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** iCloud, brand colour #3E82F4. */
export function IcloudLogo({ size = 48, alt = "iCloud", style, ...props }: IcloudLogoProps) {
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

export default IcloudLogo;
