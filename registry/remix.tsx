// Remix logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjk3Ij48dGl0bGU+U2hhcGU8L3RpdGxlPjxwYXRoIGZpbGw9IiMxMjEyMTIiIGQ9Ik0xNDEuNjc1IDBDMjE4LjA0NyAwIDI1NiAzNi4zNSAyNTYgOTQuNDE0YzAgNDMuNDMtMjYuNzA3IDcxLjc1My02Mi43ODUgNzYuNDc0IDMwLjQ1NSA2LjEzNyA0OC4yNTkgMjMuNjA0IDUxLjU0IDU4LjA2NWwuNDc0IDYuMzM3LjQxNSA1LjkyNC4zNTggNS41NDIuMjQ5IDQuMTc5LjI2NyA0LjkzLjEzOCAyLjgxNC4xOTggNC40Ny4xNTkgNC4yMjIuMDc5IDIuNDI3LjEwNyAzLjg4OC4wOTIgNC40NDYuMDMzIDIuMTQ4LjA2IDYuMjI2LjAyIDYuNDk2djMuODg1aC03OC43NThsLjAwNC0xLjYyLjAyOC0zLjE0Ny4wNDctMy4wNjUuMTM2LTcuNDI0LjAzNS0yLjQ4OS4wMjctMy45MDItLjAwNC0yLjQ5Ni0uMDIzLTIuNjE3LS4wMzItMi4wNTQtLjA2NC0yLjg3Ni0uMDk0LTMuMDUtLjEyNS0zLjI0Mi0uMTYtMy40NTUtLjA5Ni0xLjgxMy0uMTYtMi44MzMtLjE4Ni0yLjk3Ni0uMjg3LTQuMjA0LS4yNDctMy4zNDJhMTE3IDExNyAwIDAgMC0uMjQ3LTMuMDJsLS4yMDItMS45MzRjLTIuNi0yMi44MjctMTEuNjU1LTMyLjE1Ny0yNy4xNjMtMzUuMjY5bC0xLjMwNy0uMjQ1YTYwIDYwIDAgMCAwLTIuNzA0LS40MDhsLTEuMzk3LS4xNjRxLS4zNTMtLjAzOC0uNzEtLjA3M2wtMS40NDItLjEyNy0xLjQ3MS0uMTAzLTEuNTAyLS4wODEtMS41MTQtLjA1OC0xLjU0NC0uMDM5LTEuNTc0LS4wMThMMCAxOTguNzRWMTM2LjloMTI3LjYycTMuMTI5IDAgNi4wNjYtLjEybDEuOTM2LS4wOTUgMS44OTMtLjEyMiAxLjg1LS4xNXEuNDU4LS4wNDIuOTA5LS4wODZsMS43ODUtLjE5M2E4NiA4NiAwIDAgMCAzLjQ0Mi0uNDc1bDEuNjU3LS4yOGMyMC43MDktMy43NTUgMzEuMDYzLTE0Ljc0OSAzMS4wNjMtMzYuMiAwLTI0LjA3NS0xNi44NjctMzguNjY2LTUwLjYwMi0zOC42NjZIMFYwek04My4yNzYgMjUwLjc4NWMxMC4zMzMgMCAxNC42NTcgNS43MzggMTYuMTk3IDExLjIzbC4yMDMuNzkuMTY3Ljc4Mi4xMDkuNjE3LjA0Ni4zMDYuMDc4LjYwMy4wNTguNTkuMDIzLjI5LjAzMS41NjkuMDEuMjc4LjAwOC41NHYyOS41MDdIMHYtNDYuMTAyeiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjk3Ij48dGl0bGU+U2hhcGU8L3RpdGxlPjxwYXRoIGZpbGw9IiNmZmZmZmYiIGQ9Ik0xNDEuNjc1IDBDMjE4LjA0NyAwIDI1NiAzNi4zNSAyNTYgOTQuNDE0YzAgNDMuNDMtMjYuNzA3IDcxLjc1My02Mi43ODUgNzYuNDc0IDMwLjQ1NSA2LjEzNyA0OC4yNTkgMjMuNjA0IDUxLjU0IDU4LjA2NWwuNDc0IDYuMzM3LjQxNSA1LjkyNC4zNTggNS41NDIuMjQ5IDQuMTc5LjI2NyA0LjkzLjEzOCAyLjgxNC4xOTggNC40Ny4xNTkgNC4yMjIuMDc5IDIuNDI3LjEwNyAzLjg4OC4wOTIgNC40NDYuMDMzIDIuMTQ4LjA2IDYuMjI2LjAyIDYuNDk2djMuODg1aC03OC43NThsLjAwNC0xLjYyLjAyOC0zLjE0Ny4wNDctMy4wNjUuMTM2LTcuNDI0LjAzNS0yLjQ4OS4wMjctMy45MDItLjAwNC0yLjQ5Ni0uMDIzLTIuNjE3LS4wMzItMi4wNTQtLjA2NC0yLjg3Ni0uMDk0LTMuMDUtLjEyNS0zLjI0Mi0uMTYtMy40NTUtLjA5Ni0xLjgxMy0uMTYtMi44MzMtLjE4Ni0yLjk3Ni0uMjg3LTQuMjA0LS4yNDctMy4zNDJhMTE3IDExNyAwIDAgMC0uMjQ3LTMuMDJsLS4yMDItMS45MzRjLTIuNi0yMi44MjctMTEuNjU1LTMyLjE1Ny0yNy4xNjMtMzUuMjY5bC0xLjMwNy0uMjQ1YTYwIDYwIDAgMCAwLTIuNzA0LS40MDhsLTEuMzk3LS4xNjRxLS4zNTMtLjAzOC0uNzEtLjA3M2wtMS40NDItLjEyNy0xLjQ3MS0uMTAzLTEuNTAyLS4wODEtMS41MTQtLjA1OC0xLjU0NC0uMDM5LTEuNTc0LS4wMThMMCAxOTguNzRWMTM2LjloMTI3LjYycTMuMTI5IDAgNi4wNjYtLjEybDEuOTM2LS4wOTUgMS44OTMtLjEyMiAxLjg1LS4xNXEuNDU4LS4wNDIuOTA5LS4wODZsMS43ODUtLjE5M2E4NiA4NiAwIDAgMCAzLjQ0Mi0uNDc1bDEuNjU3LS4yOGMyMC43MDktMy43NTUgMzEuMDYzLTE0Ljc0OSAzMS4wNjMtMzYuMiAwLTI0LjA3NS0xNi44NjctMzguNjY2LTUwLjYwMi0zOC42NjZIMFYwek04My4yNzYgMjUwLjc4NWMxMC4zMzMgMCAxNC42NTcgNS43MzggMTYuMTk3IDExLjIzbC4yMDMuNzkuMTY3Ljc4Mi4xMDkuNjE3LjA0Ni4zMDYuMDc4LjYwMy4wNTguNTkuMDIzLjI5LjAzMS41NjkuMDEuMjc4LjAwOC41NHYyOS41MDdIMHYtNDYuMTAyeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjEuNTExIDE4LjUwOGMuMjE2IDIuNzczLjIxNiA0LjA3My4yMTYgNS40OTJIMTUuMzFjMC0uMzA5LjAwNi0uNTkyLjAxMS0uODc4LjAxOC0uODkyLjAzNi0xLjgyMS0uMTA5LTMuNjk4LS4xOS0yLjc0Ny0xLjM3NC0zLjM1OC0zLjU1LTMuMzU4SDEuNTc0di01SDExLjk3YzIuNzQ4IDAgNC4xMjItLjgzNSA0LjEyMi0zLjA0OSAwLTEuOTQ2LTEuMzc0LTMuMTI1LTQuMTIyLTMuMTI1SDEuNTczVjBoMTEuNTQxYzYuMjIxIDAgOS4zMTMgMi45MzggOS4zMTMgNy42MzIgMCAzLjUxMS0yLjE3NiA1LjgtNS4xMTQgNi4xODIgMi40OC40OTcgMy45MyAxLjkwOSA0LjE5OCA0LjY5NE0xLjU3MyAyNHYtMy43MjdoNi43ODRjMS4xMzMgMCAxLjM3OS44NCAxLjM3OSAxLjM0MlYyNFoiLz48L3N2Zz4K\") center / contain no-repeat";

export type RemixLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Remix, brand colour #000000. */
export function RemixLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Remix", style, ...props }: RemixLogoProps) {
  if (variant === "mono") {
    return (
      <span
        role="img"
        aria-label={alt}
        style={{ display: "inline-block", width: size, height: size, flex: "none", backgroundColor: color, WebkitMask: mono, mask: mono, ...style }}
        {...(props as object)}
      />
    );
  }
  return (
    <img
      src={variant === "dark" ? dark : icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default RemixLogo;
