// Accountable logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgcng9IjExMiIvPjxwYXRoIGZpbGw9IiNlNWU4ZWMiIGQ9Ik0yNjUuMSA4MS43Yy02LjQgMC0xOC44LS42LTI0LjUuOC0xMC42IDIuNS0yMCAxMi44LTIwIDI0djE4LjlhMjYuMyAyNi4zIDAgMCAxLTI1LjIgMjUuN2gtMTguOWMtMTIuMyAwLTI1LjQgMTEuOC0yNS40IDI0LjN2MjFjMCAxMi41LTEyLjkgMjQuMi0yNS4zIDI0LjJoLTE4LjJjLTEzLjQgMC0yNS45IDExLjYtMjUuOSAyNS4xVjI2NmMwIDEyLjUgMTEuNSAyNS40IDI0LjIgMjUuNGgyMS43YzEyLjEgMCAyNC45LTExLjcgMjQuOS0yMy45di0yMWEyOCAyOCAwIDAgMSA2LjEtMTVjOC4yLTkuOCAxNy4xLTkuNSAyOC42LTkuNSA5IDAgMTUuNy45IDIzLjUtNC42YTI3IDI3IDAgMCAwIDExLjMtMjB2LTE4LjljMC0yNC42IDIzLjQtMjcgNDItMjUuOSAxNC42LjggMjYgMTEuMyAyNiAyNi4zdjE4LjJjMCAxMi41IDEyLjEgMjQuOSAyNC42IDI0LjloMTguMmMxMy41IDAgMjYuNyAxMS4xIDI2LjcgMjQuOXYyMWMwIDExLjUgMTIuOSAyMy41IDI0LjQgMjMuNWgyMWMxMy42IDAgMjUuNC0xMiAyNS40LTI1LjV2LTE5LjZhMjYuNCAyNi40IDAgMCAwLTI1LjMtMjUuN2gtMTguOWMtMTIuOSAwLTI1LjItMTItMjUuMi0yNXYtMTguOWMwLTEyLjctMTEuOC0yNS41LTI0LjYtMjUuNWgtMjFjLTEyLjEgMC0yMy45LTEzLjItMjMuOS0yNS4xdi0xOS42YzAtMTQuOC0xMi43LTIzLjUtMjYuMy0yNC44bS41IDEzOC45Yy02LjIgMC0xOS0uNi0yNC40LjYtMTEgMi41LTIwLjYgMTIuOS0yMC42IDI0LjR2MTguOWMwIDgtNC44IDE2LjMtMTEuMyAyMC44LTcuOSA1LjUtMTQuNSA0LjctMjMuNSA0LjctNy4zIDAtMTMtLjYtMTkuOCAyLjdhMjYgMjYgMCAwIDAtMTQuOCAyMi45djE5LjZhMjYuNCAyNi40IDAgMCAwIDI1LjEgMjUuN2gyMC40YzExLjcgMCAyMi4yLTkuMyAyNC43LTIwLjcgMS00LjkuNi0xMy41LjYtMTguOSAwLTI3LjEgMTctMzAuMiAzOS4zLTI5LjkgMTQuMS4yIDI4LjcgOS4zIDI4LjcgMjQuNHYyMS4xYzAgMTEuOCAxMyAyNCAyNC44IDI0aDIxYTI2LjYgMjYuNiAwIDAgMCAyNS4xLTI1LjN2LTIwLjNhMjYuNiAyNi42IDAgMCAwLTI1LjYtMjUuM2gtMTguOWMtMTIuOSAwLTI1LTEyLjUtMjUtMjUuNHYtMTguOWMwLTE0LjYtMTIuMi0yMy43LTI1LjgtMjUuMW0tLjMgMTM4LjljLTYuNCAwLTE4LjktLjYtMjQuNS45LTEwLjcgMi44LTIwLjIgMTMuNC0yMC4yIDI0Ljd2MTkuNmMwIDEzIDEyLjggMjUuNiAyNS44IDI1LjZoMTguOWEyNy40IDI3LjQgMCAwIDAgMjYuMS0yNnYtMTguMmMwLTE1LjMtMTEuOC0yNC45LTI2LjEtMjYuNiIvPjwvc3ZnPgo=";

export type AccountableLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Accountable, brand colour #000000. */
export function AccountableLogo({ size = 48, alt = "Accountable", style, ...props }: AccountableLogoProps) {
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

export default AccountableLogo;
