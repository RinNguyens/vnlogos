// Filecoin logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIG92ZXJmbG93PSJ2aXNpYmxlIiBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJub25lIiBzdHlsZT0iZGlzcGxheTpibG9jayIgdmlld0JveD0iMCAwIDQxLjc5IDQxLjc5Ij48ZyBjbGlwLXBhdGg9InVybCgjZmlsZWNvaW4tY2xpcDBfMF8xNDgpIj48bWFzayBpZD0iZmlsZWNvaW4tbWFzazBfMF8xNDgiIHdpZHRoPSI0MyIgaGVpZ2h0PSI0MyIgeD0iLTEiIHk9Ii0xIiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIiBzdHlsZT0ibWFzay10eXBlOmx1bWluYW5jZSI+PHBhdGggZmlsbD0iI2ZmZiIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMCAwaDQxLjc4djQxLjc5SDB6IiBjbGlwLXJ1bGU9ImV2ZW5vZGQiLz48L21hc2s+PGcgbWFzaz0idXJsKCNmaWxlY29pbi1tYXNrMF8wXzE0OCkiPjxwYXRoIGZpbGw9IiMwMDkwZmYiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTIwLjkgNDEuNzljLTExLjUgMC0yMC45LTkuNC0yMC45LTIxQy4xIDkuMjkgOS40LS4xMSAyMSAwYzExLjQ5LjEgMjAuNzkgOS40IDIwLjc5IDIxLjFhMjAuOSAyMC45IDAgMCAxLTIwLjkgMjAuNjkiIGNsaXAtcnVsZT0iZXZlbm9kZCIvPjwvZz48cGF0aCBmaWxsPSIjZmZmIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Im0yMi44OCAxOC4zOS0uNjMgMy4zNCA1Ljk2Ljg0LS40MiAxLjU2LTUuODUtLjgzYy0uNDIgMS4zNS0uNjMgMi44Mi0xLjE1IDQuMDdhNTMgNTMgMCAwIDEtMS42NyA0LjI4QTUuNiA1LjYgMCAwIDEgMTQuODMgMzVjLTEuMTUuMi0yLjQuMS0zLjM0LS42My0uMzEtLjItLjYzLS42My0uNjMtLjk0IDAtLjQyLjIxLS45NC41My0xLjE1LjItLjEuNzMgMCAxLjA0LjEuMzEuMzIuNjMuNzQuODQgMS4xNS42Mi44NCAxLjQ2Ljk1IDIuMy4zMmE2LjMgNi4zIDAgMCAwIDEuNzctMy4xNGMuNjMtMi41IDEuMjUtNC45IDEuNzgtNy40MXYtLjQybC01LjU0LS44NC4yLTEuNTYgNS43Ni44My43My0zLjI0LTUuOTYtLjk0LjIxLTEuNjcgNi4xNi44NGMuMjEtLjYzLjMyLTEuMTUuNTMtMS42Ny41Mi0xLjg4IDEuMDQtMy43NyAyLjMtNS40NHMyLjcxLTIuNzEgNC45LTIuNmMuOTUgMCAxLjg5LjMgMi41MSAxLjA0LjEuMS4zMi4zMS4zMi41MiAwIC40MiAwIC45NC0uMzIgMS4yNS0uNDIuMzItLjk0LjIxLTEuMzYtLjItLjMtLjMyLS41Mi0uNjMtLjgzLS45NS0uNjMtLjgzLTEuNTctLjk0LTIuMy0uMmE3IDcgMCAwIDAtMS4zNiAxLjk4Yy0uNzMgMi4yLTEuMjUgNC41LTEuOTggNi43OWw1Ljc0Ljg0LS40MSAxLjU2eiIgY2xpcC1ydWxlPSJldmVub2RkIi8+PC9nPjxkZWZzPjxjbGlwUGF0aCBpZD0iZmlsZWNvaW4tY2xpcDBfMF8xNDgiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0wIDBoNDEuNzl2NDEuNzlIMHoiLz48L2NsaXBQYXRoPjwvZGVmcz48L3N2Zz4K";

export type FilecoinLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Filecoin, brand colour #0090FF. */
export function FilecoinLogo({ size = 48, alt = "Filecoin", style, ...props }: FilecoinLogoProps) {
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

export default FilecoinLogo;
