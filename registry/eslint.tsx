// ESLint logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyNSI+PHBhdGggZmlsbD0iIzgwODBmMiIgZD0ibTc3Ljk2NSA4MC41NjggNDguNTctMjguMDQyYTMuOTMgMy45MyAwIDAgMSAzLjkzIDBsNDguNTcgMjguMDQyQTMuOTMgMy45MyAwIDAgMSAxODEgODMuOTcxdjU2LjA4NGMwIDEuNDAzLS43NSAyLjctMS45NjUgMy40MDNsLTQ4LjU3IDI4LjA0MmEzLjkzIDMuOTMgMCAwIDEtMy45MyAwbC00OC41Ny0yOC4wNDJBMy45MyAzLjkzIDAgMCAxIDc2IDE0MC4wNTVWODMuOTdjLjAwMS0xLjQwNC43NS0yLjcgMS45NjUtMy40MDMiLz48cGF0aCBmaWxsPSIjNGIzMmMzIiBkPSJNMjU0LjQxNyAxMDcuNDE3IDE5Ni4zMjMgNi4zNUMxOTQuMjEzIDIuNjk2IDE5MC4zMTUgMCAxODYuMDk1IDBINjkuOTA2Yy00LjIyIDAtOC4xMiAyLjY5Ni0xMC4yMyA2LjM1TDEuNTgzIDEwNy4xOTRjLTIuMTEgMy42NTUtMi4xMSA4LjI2OCAwIDExLjkyM2w1OC4wOTMgMTAwLjIzOWMyLjExIDMuNjU0IDYuMDEgNS41MjIgMTAuMjMgNS41MjJoMTE2LjE4OGM0LjIyIDAgOC4xMTktMS44MTIgMTAuMjI4LTUuNDY3bDU4LjA5NC0xMDAuNDAyYzIuMTEyLTMuNjUzIDIuMTEyLTcuOTM4IDAtMTEuNTkybS00OC4xMDUgNDguNmMwIDEuNDg1LS44OTQgMi44Ni0yLjE4MiAzLjYwNGwtNzMuOTk5IDQyLjY5M2E0LjIxIDQuMjEgMCAwIDEtNC4xODYgMGwtNzQuMDU2LTQyLjY5M2MtMS4yODctLjc0NC0yLjE4OC0yLjExOC0yLjE4OC0zLjYwNVY3MC42MjhjMC0xLjQ4Ny44ODgtMi44NiAyLjE3Ni0zLjYwNGw3My45OTUtNDIuNjk0YTQuMiA0LjIgMCAwIDEgNC4xODUgMGw3NC4wNiA0Mi42OTRjMS4yODkuNzQ0IDIuMTk1IDIuMTE3IDIuMTk1IDMuNjA0eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyNSI+PHBhdGggZmlsbD0iIzgwODBmMiIgZD0ibTc3Ljk2NSA4MC41NjggNDguNTctMjguMDQyYTMuOTMgMy45MyAwIDAgMSAzLjkzIDBsNDguNTcgMjguMDQyQTMuOTMgMy45MyAwIDAgMSAxODEgODMuOTcxdjU2LjA4NGMwIDEuNDAzLS43NSAyLjctMS45NjUgMy40MDNsLTQ4LjU3IDI4LjA0MmEzLjkzIDMuOTMgMCAwIDEtMy45MyAwbC00OC41Ny0yOC4wNDJBMy45MyAzLjkzIDAgMCAxIDc2IDE0MC4wNTVWODMuOTdjLjAwMS0xLjQwNC43NS0yLjcgMS45NjUtMy40MDMiLz48cGF0aCBmaWxsPSIjNWM0NGNmIiBkPSJNMjU0LjQxNyAxMDcuNDE3IDE5Ni4zMjMgNi4zNUMxOTQuMjEzIDIuNjk2IDE5MC4zMTUgMCAxODYuMDk1IDBINjkuOTA2Yy00LjIyIDAtOC4xMiAyLjY5Ni0xMC4yMyA2LjM1TDEuNTgzIDEwNy4xOTRjLTIuMTEgMy42NTUtMi4xMSA4LjI2OCAwIDExLjkyM2w1OC4wOTMgMTAwLjIzOWMyLjExIDMuNjU0IDYuMDEgNS41MjIgMTAuMjMgNS41MjJoMTE2LjE4OGM0LjIyIDAgOC4xMTktMS44MTIgMTAuMjI4LTUuNDY3bDU4LjA5NC0xMDAuNDAyYzIuMTEyLTMuNjUzIDIuMTEyLTcuOTM4IDAtMTEuNTkybS00OC4xMDUgNDguNmMwIDEuNDg1LS44OTQgMi44Ni0yLjE4MiAzLjYwNGwtNzMuOTk5IDQyLjY5M2E0LjIxIDQuMjEgMCAwIDEtNC4xODYgMGwtNzQuMDU2LTQyLjY5M2MtMS4yODctLjc0NC0yLjE4OC0yLjExOC0yLjE4OC0zLjYwNVY3MC42MjhjMC0xLjQ4Ny44ODgtMi44NiAyLjE3Ni0zLjYwNGw3My45OTUtNDIuNjk0YTQuMiA0LjIgMCAwIDEgNC4xODUgMGw3NC4wNiA0Mi42OTRjMS4yODkuNzQ0IDIuMTk1IDIuMTE3IDIuMTk1IDMuNjA0eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNy4yNTcgOS4xMzIgMTEuODE2IDYuNWEuMzcuMzcgMCAwIDEgLjM2OCAwbDQuNTU5IDIuNjMyYS4zNy4zNyAwIDAgMSAuMTg0LjMydjUuMjYzYS4zNy4zNyAwIDAgMS0uMTg0LjMxOWwtNC41NTkgMi42MzJhLjM3LjM3IDAgMCAxLS4zNjggMGwtNC41NTktMi42MzJhLjM3LjM3IDAgMCAxLS4xODQtLjMyVjkuNDUyYS4zNy4zNyAwIDAgMSAuMTg0LS4zMm0xNi41OTUgMi4zOTgtNS40NDYtOS40NzVjLS4xOTgtLjM0My0uNTY0LS41OTYtLjk2LS41OTZINi41NTVjLS4zOTYgMC0uNzYyLjI1My0uOTYuNTk2TC4xNDkgMTEuNTA5YTEuMTMgMS4xMyAwIDAgMCAwIDEuMTE3bDUuNDQ3IDkuMzk4Yy4xOTcuMzQyLjU2My41MTcuOTU5LjUxN2gxMC44OTNjLjM5NSAwIC43Ni0uMTcuOTU5LS41MTJsNS40NDYtOS40MTNhMS4wNyAxLjA3IDAgMCAwIDAtMS4wODZtLTQuNTEgNC41NTZhLjQuNCAwIDAgMS0uMjA0LjMzOEwxMi4yIDIwLjQyNmEuNC40IDAgMCAxLS4zOTIgMGwtNi45NDMtNC4wMDJhLjQuNCAwIDAgMS0uMjA1LS4zMzhWOC4wOGMwLS4xNC4wODMtLjI2OS4yMDQtLjMzOEwxMS44IDMuNzRjLjEyLS4wNy4yNzItLjA3LjM5MiAwbDYuOTQzIDQuMDAzYS40LjQgMCAwIDEgLjIwNi4zMzh6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type EslintLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** ESLint, brand colour #4B32C3. */
export function EslintLogo({ size = 48, variant = "icon", color = "currentColor", alt = "ESLint", style, ...props }: EslintLogoProps) {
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

export default EslintLogo;
