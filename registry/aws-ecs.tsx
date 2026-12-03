// AWS ECS logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkFXUyBFbGFzdGljIENvbnRhaW5lciBTZXJ2aWNlIChFQ1MpPC90aXRsZT48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImF3cy1lY3MtYSIgeDE9IjAlIiB4Mj0iMTAwJSIgeTE9IjEwMCUiIHkyPSIwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2M4NTExYiIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2Y5MCIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9InVybCgjYXdzLWVjcy1hKSIgZD0iTTAgMGgyNTZ2MjU2SDB6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0ibTIwNC44IDE1NC4zNDktMjUuNi0xNS4zNjNWMTAyLjRjMC0xLjE0LS42MDItMi4xOTItMS41ODctMi43NjVMMTQwLjggNzguMTYzVjQ3LjIwNmw2NCAzNy44MjF6bTQuODI5LTczLjkwNC03MC40LTQxLjZhMy4yMSAzLjIxIDAgMCAwLTMuMjE2LS4wMjZBMy4yMSAzLjIxIDAgMCAwIDEzNC40IDQxLjZWODBjMCAxLjEzNi42MDUgMi4xODkgMS41ODcgMi43NjVsMzYuODEzIDIxLjQ3MlYxNDAuOGMwIDEuMTIzLjU5MiAyLjE2NiAxLjU1NSAyLjc0MmwzMiAxOS4yYTMuMTkgMy4xOSAwIDAgMCAzLjIyMy4wNDJBMy4yIDMuMiAwIDAgMCAyMTEuMiAxNjBWODMuMmMwLTEuMTMzLS41OTUtMi4xOC0xLjU3MS0yLjc1NW0tODAuMjA1IDEzMy41MTdMNTQuNCAxNzQuMDc3di04OS4wNWw2NC0zNy44MnYzMS4wMzZMODQuNjgyIDk5LjdhMy4yIDMuMiAwIDAgMC0xLjQ4MiAyLjd2NTQuNGMwIDEuMTk0LjY2NiAyLjI4OCAxLjcyMiAyLjgzOGw0My4wNSAyMi40Yy45MjQuNDggMi4wMjUuNDg0IDIuOTQ2LjAwNGw0MS43NjctMjEuNTgxIDI1LjcwMiAxNS40MjR6bTc3LjAyNC00MC43MDgtMzItMTkuMmEzLjIgMy4yIDAgMCAwLTMuMTE3LS4wOTZsLTQxLjg3NSAyMS42MzZMODkuNiAxNTQuODU4di01MC43MDFMMTIzLjMxOCA4Mi43QTMuMiAzLjIgMCAwIDAgMTI0LjggODBWNDEuNmEzLjIgMy4yIDAgMCAwLTEuNjEzLTIuNzgyIDMuMjEgMy4yMSAwIDAgMC0zLjIxNi4wMjZsLTcwLjQgNDEuNkEzLjIgMy4yIDAgMCAwIDQ4IDgzLjJWMTc2YzAgMS4xOC42NTMgMi4yNjkgMS42OTYgMi44MjZsNzguMjUzIDQxLjZhMy4yIDMuMiAwIDAgMCAzLjA1LS4wMjZsNzUuMzUtNDEuNmEzLjIgMy4yIDAgMCAwIDEuNjUyLTIuNzQyIDMuMjEgMy4yMSAwIDAgMC0xLjU1My0yLjgwNCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48ZGVmcz48bWFzayBpZD0iYXdzLWVjcy1tb25vLWN1dCIgbWFza1VuaXRzPSJ1c2VyU3BhY2VPblVzZSIgeD0iMCIgeT0iMCIgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyNTYiPjxnIGZpbGw9IiNmZmYiPjx0aXRsZT5BV1MgRWxhc3RpYyBDb250YWluZXIgU2VydmljZSAoRUNTKTwvdGl0bGU+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJhd3MtZWNzLWEiIHgxPSIwJSIgeDI9IjEwMCUiIHkxPSIxMDAlIiB5Mj0iMCUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNmZmYiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNmZmYiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDI1NnYyNTZIMHoiLz48cGF0aCBmaWxsPSIjMDAwIiBkPSJtMjA0LjggMTU0LjM0OS0yNS42LTE1LjM2M1YxMDIuNGMwLTEuMTQtLjYwMi0yLjE5Mi0xLjU4Ny0yLjc2NUwxNDAuOCA3OC4xNjNWNDcuMjA2bDY0IDM3LjgyMXptNC44MjktNzMuOTA0LTcwLjQtNDEuNmEzLjIxIDMuMjEgMCAwIDAtMy4yMTYtLjAyNkEzLjIxIDMuMjEgMCAwIDAgMTM0LjQgNDEuNlY4MGMwIDEuMTM2LjYwNSAyLjE4OSAxLjU4NyAyLjc2NWwzNi44MTMgMjEuNDcyVjE0MC44YzAgMS4xMjMuNTkyIDIuMTY2IDEuNTU1IDIuNzQybDMyIDE5LjJhMy4xOSAzLjE5IDAgMCAwIDMuMjIzLjA0MkEzLjIgMy4yIDAgMCAwIDIxMS4yIDE2MFY4My4yYzAtMS4xMzMtLjU5NS0yLjE4LTEuNTcxLTIuNzU1bS04MC4yMDUgMTMzLjUxN0w1NC40IDE3NC4wNzd2LTg5LjA1bDY0LTM3LjgydjMxLjAzNkw4NC42ODIgOTkuN2EzLjIgMy4yIDAgMCAwLTEuNDgyIDIuN3Y1NC40YzAgMS4xOTQuNjY2IDIuMjg4IDEuNzIyIDIuODM4bDQzLjA1IDIyLjRjLjkyNC40OCAyLjAyNS40ODQgMi45NDYuMDA0bDQxLjc2Ny0yMS41ODEgMjUuNzAyIDE1LjQyNHptNzcuMDI0LTQwLjcwOC0zMi0xOS4yYTMuMiAzLjIgMCAwIDAtMy4xMTctLjA5NmwtNDEuODc1IDIxLjYzNkw4OS42IDE1NC44NTh2LTUwLjcwMUwxMjMuMzE4IDgyLjdBMy4yIDMuMiAwIDAgMCAxMjQuOCA4MFY0MS42YTMuMiAzLjIgMCAwIDAtMS42MTMtMi43ODIgMy4yMSAzLjIxIDAgMCAwLTMuMjE2LjAyNmwtNzAuNCA0MS42QTMuMiAzLjIgMCAwIDAgNDggODMuMlYxNzZjMCAxLjE4LjY1MyAyLjI2OSAxLjY5NiAyLjgyNmw3OC4yNTMgNDEuNmEzLjIgMy4yIDAgMCAwIDMuMDUtLjAyNmw3NS4zNS00MS42YTMuMiAzLjIgMCAwIDAgMS42NTItMi43NDIgMy4yMSAzLjIxIDAgMCAwLTEuNTUzLTIuODA0Ii8+PC9nPjwvbWFzaz48L2RlZnM+PHJlY3QgeD0iMCIgeT0iMCIgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyNTYiIGZpbGw9ImN1cnJlbnRDb2xvciIgbWFzaz0idXJsKCNhd3MtZWNzLW1vbm8tY3V0KSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type AwsEcsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** AWS ECS, brand colour #C8511B. */
export function AwsEcsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "AWS ECS", style, ...props }: AwsEcsLogoProps) {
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

export default AwsEcsLogo;
