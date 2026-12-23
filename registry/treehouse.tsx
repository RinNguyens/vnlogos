// Treehouse logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9InRyZWVob3VzZS1jIj48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIvPjwvY2xpcFBhdGg+PC9kZWZzPjxjaXJjbGUgY3g9IjEyNSIgY3k9IjEyNSIgcj0iMTI1IiBmaWxsPSIjMTkxOTE4Ii8+PGcgY2xpcC1wYXRoPSJ1cmwoI3RyZWVob3VzZS1jKSI+PHBhdGggZmlsbD0iIzAwZTJjMSIgZD0iTTEyMi43IDQzLjMgOTIgNjZhNDM2IDQzNiAwIDAgMC0yOSAyMS45YzAgLjQgMi40IDIuMyAxMC45IDguNkM4OS4yIDEwNy44IDg5LjUgMTA4IDkwIDEwOGMuMiAwIDgtNS43IDE3LjQtMTIuN0EyMzUgMjM1IDAgMCAxIDEyNSA4Mi42Yy40IDAgNS44IDQgMTcuNyAxMi43bDE3LjQgMTIuN2MuNCAwIDEuMy0uNyAxNi40LTExLjggOC02IDEwLjQtNy45IDEwLjQtOC4zcy02LjItNS0yOC44LTIxLjhjLTMyLTIzLjctMzIuMy0yNC0zMi45LTI0LjJxLS40LS4xLTIuNSAxLjRtLTI5IDgyYTQ4OCA0ODggMCAwIDAtMzAuNiAyMy4yYzAgLjcgMjYgMjAgMjYuOCAyMCAuMyAwIDcuNy01LjMgMTYuNS0xMS45IDIwLjMtMTUgMTguNC0xMy44IDE5LjMtMTMuMmwxNy40IDEyLjhhMjI1IDIyNSAwIDAgMCAxNy4yIDEyLjNjLjgtLjIgMjYuNy0xOS41IDI2LjctMjBzLTYxLjEtNDUuOC02Mi00NmMtLjUgMC03LjcgNS4zLTMxLjIgMjIuOE0xMjIgMTcwYTQwNiA0MDYgMCAwIDAtMjQgMTggNzg3IDc4NyAwIDAgMCAyNS43IDE5LjNjMSAuNyAxLjMuOCAxLjguNi45LS41IDI2LjEtMTkuMiAyNi4zLTE5LjZxLjEtLjQtLjEtLjdjLS41LS42LTI2LjMtMTkuNy0yNi43LTE5Ljd6Ii8+PC9nPjwvc3ZnPgo=";

export type TreehouseLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Treehouse, brand colour #00E2C1. */
export function TreehouseLogo({ size = 48, alt = "Treehouse", style, ...props }: TreehouseLogoProps) {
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

export default TreehouseLogo;
