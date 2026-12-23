// CYBER logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMTIgMjEyIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImN5YmVyLWMyIj48cGF0aCBkPSJNMCAwaDIxMnYyMTJIMFoiLz48L2NsaXBQYXRoPjwvZGVmcz48ZyBjbGlwLXBhdGg9InVybCgjY3liZXItYzIpIiBkYXRhLW49IjE6MjQ4Ij48cGF0aCBmaWxsPSIjYjdmN2IwIiBkPSJNMTA2IDY4LjE0YTM3Ljg2IDM3Ljg2IDAgMSAxIDAgNzUuNzIgMzcuODYgMzcuODYgMCAwIDEgMC03NS43Mk0xMDYgMEM5MS43MiAwIDc3LjgzIDIuODEgNjQuNzIgOC4zNmExMDYgMTA2IDAgMCAwLTMzLjY4IDIyLjY4QTEwNiAxMDYgMCAwIDAgOC4zNiA2NC43MkMyLjggNzcuODIgMCA5MS43MiAwIDEwNnMyLjgxIDI4LjE3IDguMzYgNDEuMjhhMTA2IDEwNiAwIDAgMCAyMi42OCAzMy42OCAxMDYgMTA2IDAgMCAwIDMzLjY4IDIyLjY4YzEzLjEgNS41NSAyNyA4LjM2IDQxLjI4IDguMzZzMjguMTctMi44MSA0MS4yOC04LjM2YTEwNiAxMDYgMCAwIDAgMzMuNjgtMjIuNjggMTA2IDEwNiAwIDAgMCAyMi42OC0zMy42OGM1LjU1LTEzLjEgOC4zNi0yNyA4LjM2LTQxLjI4cy0yLjgxLTI4LjE3LTguMzYtNDEuMjhhMTA2IDEwNiAwIDAgMC0yMi42OC0zMy42OCAxMDYgMTA2IDAgMCAwLTMzLjY4LTIyLjY4QTEwNSAxMDUgMCAwIDAgMTA2IDAiIGRhdGEtbj0iMToyNDkiLz48cGF0aCBmaWxsPSIjMDdkYzEwIiBkPSJNMTA2IDY4LjE0YTM3Ljg2IDM3Ljg2IDAgMSAxIDAgNzUuNzIgMzcuODYgMzcuODYgMCAwIDEgMC03NS43Mm0wLTQ1LjQzYy00NS45MiAwLTgzLjI4IDM3LjM3LTgzLjI4IDgzLjI5czM3LjM2IDgzLjI5IDgzLjI4IDgzLjI5IDgzLjMtMzcuMzcgODMuMy04My4yOS0zNy4zOC04My4yOS04My4zLTgzLjI5IiBkYXRhLW49IjE6MjUwIi8+PHBhdGggZmlsbD0iIzBjOWIwMCIgZD0iTTEwNiA2OC4xNGEzNy44NiAzNy44NiAwIDEgMSAwIDc1LjcyIDM3Ljg2IDM3Ljg2IDAgMCAxIDAtNzUuNzJtMC0yMi43MUE2MC42NCA2MC42NCAwIDAgMCA0NS40MyAxMDYgNjAuNjQgNjAuNjQgMCAwIDAgMTA2IDE2Ni41NyA2MC42NCA2MC42NCAwIDAgMCAxNjYuNTcgMTA2IDYwLjY0IDYwLjY0IDAgMCAwIDEwNiA0NS40MyIgZGF0YS1uPSIxOjI1MSIvPjxwYXRoIGZpbGw9IiNlYWVhZWEiIGQ9Ik0xMDYgNjguMTRhMzcuODYgMzcuODYgMCAxIDEgMCA3NS43MiAzNy44NiAzNy44NiAwIDAgMSAwLTc1LjcyIiBkYXRhLW49IjE6MjUyIi8+PC9nPjwvc3ZnPgo=";

export type CyberLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** CYBER, brand colour #B7F7B0. */
export function CyberLogo({ size = 48, alt = "CYBER", style, ...props }: CyberLogoProps) {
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

export default CyberLogo;
