// VIB logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the bank, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const color = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI3My42MyIgaGVpZ2h0PSIzMi43IiB2aWV3Qm94PSIyLjU3IDMuMzUgNzMuNjMgMzIuNyI+PGRlZnM+PGNsaXBQYXRoIGlkPSJ2aWJzeW0iPjxwYXRoIGQ9Ik01MCAwaDI4djI0SDUweiIvPjwvY2xpcFBhdGg+PC9kZWZzPjxwYXRoIGZpbGw9IiMwMDY2YjMiIGQ9Ik0yMi44MiAxNS41OGgtMi41NGMtLjc4IDAtMS4wNy4yOC0xLjM3IDEuNDItLjk3IDMuOS0yLjA0IDkuOTgtNC4yOSAxMy4yMSAwIDAtLjQ4Ljg2LTEuMTYuODZzLTEuMjctLjg2LTEuMjctLjg2Yy0yLjI0LTMuMjMtMy44LTkuMzEtNC42OC0xMy4yLS4zLTEuMTQtLjQ5LTEuNDMtMS4zNy0xLjQzSDMuNjFjLS44OCAwLTEuMDcuNjYtLjk4IDEuMzMuOTggMy45OSAyLjM0IDEwLjA3IDUuNDYgMTUuMyAxLjQ2IDIuNDYgMi45MyAzLjggNS4zNiAzLjg5IDIuNTQgMCAzLjktMS4zMyA1LjM3LTMuOSAzLjEyLTUuMjIgNC4xLTExLjMgNC44Ny0xNS4yOS4yLS41NyAwLTEuMzMtLjg4LTEuMzNtNy44IDBIMjcuOGEuODYuODYgMCAwIDAtLjg4Ljg1djE4LjM0YzAgLjQ3LjM5Ljg1Ljg4Ljg1aDIuODJjLjUgMCAuODgtLjM4Ljg4LS44NVYxNi41M2MwLS40OC0uMzktLjk1LS44Ny0uOTVtMTQuNzIgMTYuNjNoLTUuMTd2LTUuNDJoNS4xN2MyLjE0IDAgMy42Ljg2IDMuNiAyLjc2IDAgMi4wOC0xLjg1IDIuNjUtMy42IDIuNjVNNDAuMTcgMTloNC41OGMxLjg2IDAgMi45My43NiAyLjkzIDIuMTggMCAxLjUyLTEuMTcgMi4yOC0yLjczIDIuMjhoLTQuNzh6bTkuMjYgNS44Yy4yLS4xLjItLjEuMy0uMmE0LjcgNC43IDAgMCAwIDIuNjMtNC4wOGMwLTMuNTEtMi44My00Ljg0LTYuOTItNC44NGgtOC43OGMtLjY4IDAtMS4wNy4zOC0xLjA3IDEuMDR2MTcuODZjMCAuODYuMzkgMS4xNC45NyAxLjE0aDkuODVjNC4yIDAgNy4yMi0xLjggNy4yMi01Ljg5LjEtMi41Ny0xLjU3LTQuNDYtNC4yLTUuMDMiLz48ZyBjbGlwLXBhdGg9InVybCgjdmlic3ltKSI+PHBhdGggZmlsbD0iI2ZjYjgxMyIgZD0iTTcwLjIzIDMuMzZjLTEuODkgMC0yLjY2LjQ5LTMuNzggMS41NGwtMi4zOCAyLjU5LTIuMzEtMi41OWMtMS4wNS0xLjA1LTEuODItMS41NC0zLjc4LTEuNTRoLTIuOHM0LjM0IDUuMzkgNC45IDYuMDJjLjk4IDEuMDUgMS41NCAxLjU0IDIuODcgMS41NGgyLjMxYzEuMjYgMCAxLjg5LS40OSAyLjg3LTEuNTQuNTYtLjU2IDQuOS02LjAyIDQuOS02LjAyeiIvPjxwYXRoIGZpbGw9IiNmMzc5MjAiIGQ9Ik02OC42OSAxMC40M2MtMS4zMy4yOC0yLjEuNTYtMi44IDEuNzVsLS41Ni45OC0uNjMuOTFjLS43IDEuMTItLjQ5IDEuODktLjA3IDMuMjkuMjguNzcgMi44IDcuMjEgMi44IDcuMjFsMS4zMy0yLjM4Yy45OC0xLjYxLjk4LTIuNTkuNTYtNC4wNmwtMS4wNS0zLjI5IDMuNDMtLjc3YzEuNDctLjM1IDIuMjQtLjg0IDMuMTUtMi41MmwxLjMzLTIuMzhjLjE0IDAtNi43MiAxLjA1LTcuNDkgMS4yNiIvPjxwYXRoIGZpbGw9IiNmNjkyMWUiIGQ9Im02My4zNyAxNC4wNy0uNTYtLjk4LS41Ni0uOThjLS43LTEuMTItMS40Ny0xLjQ3LTIuOC0xLjc1LS43Ny0uMjEtNy43LTEuMjYtNy43LTEuMjZsMS4zMyAyLjM4Yy45OCAxLjYxIDEuNzUgMi4xIDMuMTUgMi41MmwzLjU3Ljc3LTEuMDUgMy40M2E0LjcgNC43IDAgMCAwIC41NiAzLjk5bDEuMzMgMi4zOHMyLjUyLTYuNDQgMi44LTcuMjFjLjQ5LTEuNC42My0yLjE3LS4wNy0zLjI5Ii8+PC9nPjwvc3ZnPgo=";
const mask = color;

export type VibLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "height" | "color"> & {
  /** Height in px; width follows the logo. */
  height?: number;
  /** "mono" draws the logo in one colour: `tint`, or the text colour. */
  variant?: "color" | "mono";
  tint?: string;
};

/** VIB wordmark, brand colour #0066B3. The colour logo is made for light backgrounds. */
export function VibLogo({ height = 24, variant = "color", tint = "currentColor", alt = "VIB", style, ...props }: VibLogoProps) {
  if (variant === "mono") {
    const m = `url("${mask}") center / contain no-repeat`;
    return (
      <span
        role="img"
        aria-label={alt}
        style={{ display: "inline-block", height, width: Math.round(height * 2.252), backgroundColor: tint, WebkitMask: m, mask: m, ...style }}
        {...(props as object)}
      />
    );
  }
  return (
    <img
      src={color}
      height={height}
      alt={alt}
      draggable={false}
      style={{ height, width: "auto", ...style }}
      {...props}
    />
  );
}

export default VibLogo;
