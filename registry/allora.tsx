// Allora logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImFsbG9yYS1jIj48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIvPjwvY2xpcFBhdGg+PC9kZWZzPjxjaXJjbGUgY3g9IjEyNSIgY3k9IjEyNSIgcj0iMTI1IiBmaWxsPSIjMTcxNzE3Ii8+PGcgY2xpcC1wYXRoPSJ1cmwoI2FsbG9yYS1jKSI+PHBhdGggZmlsbD0iI2YyZjJmMiIgZD0iTTExOC4zIDQwLjNjLTIuOC4yLTcuMy44LTkuNSAxLjJsLTEuMy4zLTEuNCAyLjVjLTIwLjMgMzYuNS00NC41IDY1LjEtNjguMiA4MC40bC00LjEgMi43LS42LjQuMSA1LjdBODAgODAgMCAwIDAgMzcgMTU2Yy4yLjIgNi0yLjYgMTAuMy01LjFhMTU5IDE1OSAwIDAgMCAyNi41LTE5LjdjMy43LTMuMyA0LjItMy43IDQuMi0zLjJsLTIuNSA1LjhBMzc1IDM3NSAwIDAgMSA1MiAxNzkuM2wtMiAzLjIgMSAxLjNhMTAxIDEwMSAwIDAgMCAxOC41IDE4LjRjLjggMCA5LjctMTQgMTUuNi0yNWE1NjEgNTYxIDAgMCAwIDE3LTM1cTEuMy0yLjctLjEgNS40Yy0zLjkgMjIuOC05LjMgNDQtMTUuOCA2MS40LTEgMi42LTEgMi42LS41IDNhNzcgNzcgMCAwIDAgMjYgNy44IDI2MCAyNjAgMCAwIDAgMTMuMS00Mi41Yy43LTIuNyAxLjItNSAxLjQtNWEyNjEgMjYxIDAgMCAwIDEyLjcgNDMuMmwxLjUgNC4xaDEuMmMzLS4yIDEyLTIuNiAxNy42LTQuN3E4LjItMy4yIDcuNy0zLjhjLTYtMTUtMTMtNDEuNC0xNi43LTYzLjNxLS44LTUuNi41LTIuOGM0LjMgOS44IDEyLjYgMjYuNSAxNyAzNC4zIDQuNyA4LjQgMTMuNyAyMyAxNC4yIDIzYTkzIDkzIDAgMCAwIDE4LjItMThsMS41LTItMi0zLjJhMzc3IDM3NyAwIDAgMS0yNi01MS4xYy4xLS4yIDEuNC44IDIuOCAyLjJhMTU0IDE1NCAwIDAgMCAzMyAyMy42YzQuOCAyLjUgNSAyLjUgNS4zIDEuNGE5MiA5MiAwIDAgMCAzLjUtMjIuNmwuMS00LjgtLjYtLjQtNC4zLTIuOWMtMjMuNS0xNS4yLTQ4LjgtNDUuMi02Ny42LTgwLjMtMS41LTIuNy0uNy0yLjQtNi40LTMuMi02LjUtMS0xNC43LTEuMi0yMS4yLS43Ii8+PC9nPjwvc3ZnPgo=";

export type AlloraLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Allora, brand colour #171717. */
export function AlloraLogo({ size = 48, alt = "Allora", style, ...props }: AlloraLogoProps) {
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

export default AlloraLogo;
