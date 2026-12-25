// i18next logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbDpzcGFjZT0icHJlc2VydmUiIHZpZXdCb3g9IjAuOTcgMzcuNjIgMTU5LjczIDIyNy42OCI+PHRpdGxlPmkxOG5leHQ8L3RpdGxlPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0zMy4xNiAtMTcpc2NhbGUoMS41ODQ5NykiPjxwYXRoIGZpbGw9IiMwMDk2ODgiIGQ9Ik04OC44MiA1MS41OHYyNS45N0wxMTggMTUyLjQ5czguOSAxOC4zLTE2LjU3IDIyLjc2SDQzLjMxcy0yMy43NS0yLjQ3LTE4LjA2LTIxLjI4bDMwLjY3LTc2LjQyVjUxLjU4eiIvPjxwYXRoIGZpbGw9IiMwMDRkNDAiIGQ9Ik04OS40NCA0OC41NmgtMzVjLTIuODQgMC01LjE1LTIuNTItNS4xNS01LjYzIDAtMy4xMiAyLjMtNS42NCA1LjE1LTUuNjRoMzVjMi44NSAwIDUuMTUgMi41MiA1LjE1IDUuNjRzLTIuMyA1LjYzLTUuMTUgNS42MyIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik04MC4yIDkzLjk4YzMuNzYgMCA2LjgyIDMuNjcgNi44MiA4LjIxIDAgNC41My0zLjA2IDguMi02LjgyIDguMnMtNi44Mi0zLjY3LTYuODItOC4yYzAtNC41NCAzLjA2LTguMjEgNi44Mi04LjIxIi8+PGVsbGlwc2UgY3g9IjU5LjI3IiBjeT0iMTA4LjM2IiBmaWxsPSIjZmZmIiByeD0iNS43NSIgcnk9IjYuOTMiLz48cGF0aCBmaWxsPSIjMDA0ZDQwIiBkPSJNOTEuNDIgNzUuODNWNjMuNDhzMTUuNjYtMy40NiAyMy40OSAxNC43NmMwIDAtMTIuMiA4Ljg5LTIzLjUtMi40MW0tMzguMzUgMFY2My40OFMzNy40IDYwLjAyIDI5LjU3IDc4LjI0YzAgMCAxMi4xOSA4Ljg5IDIzLjQ5LTIuNDEiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTAwLjgzIDEyNi45NGE5OCA5OCAwIDAgMC01Ny4zNC0uNDZsLTEwLjU1IDI1LjRjLTQuNzUgMTUuMTcgMTUuMDggMTcuMTYgMTUuMDggMTcuMTZoNDguNTVjMjEuMjgtMy42IDEzLjg0LTE4LjM1IDEzLjg0LTE4LjM1eiIvPjxwYXRoIGZpbGw9IiMwMDRkNDAiIGQ9Ik02NC4xMyAxMzYuMzdjMCAyLjc0LTMuNjggNC45Ny04LjIxIDQuOTdzLTguMi0yLjIzLTguMi00Ljk3YzAtMi43NSAzLjY2LTQuOTcgOC4yLTQuOTdzOC4yMSAyLjIyIDguMjEgNC45N20yOS4yMiAwYzAgMi43NC0zLjY5IDQuOTctOC4yIDQuOTctNC41NiAwLTguMjItMi4yMy04LjIyLTQuOTcgMC0yLjc1IDMuNjYtNC45NyA4LjIxLTQuOTcgNC41MyAwIDguMiAyLjIyIDguMiA0Ljk3Ii8+PC9nPjwvc3ZnPgo=";

export type I18nextLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** i18next, brand colour #009688. */
export function I18nextLogo({ size = 48, alt = "i18next", style, ...props }: I18nextLogoProps) {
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

export default I18nextLogo;
