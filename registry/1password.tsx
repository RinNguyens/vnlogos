// 1Password logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxNDVmZTQiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDBhMTIgMTIgMCAxIDEgMCAyNCAxMiAxMiAwIDAgMSAwLTI0bS0uOSA0Ljg2Yy0uNDggMC0uNzIgMC0uOS4xYTEgMSAwIDAgMC0uMzguMzdjLS4xLjE5LS4xLjQzLS4xLjkydjIuNzRxMCAuMTYuMDIuMjR0LjA2LjE0bC4xOC4xNi43LjU2cS4xNS4xMy4xOC4yYS4yLjIgMCAwIDEgMCAuMTVjLS4wMi4wNi0uMDguMS0uMTkuMmwtLjcuNTYtLjE3LjE2LS4wNi4xNC0uMDIuMjR2Ni4wMWMwIC40OSAwIC43My4xLjkyYTEgMSAwIDAgMCAuMzcuMzdjLjE5LjEuNDMuMS45Mi4xaDEuNzhjLjQ5IDAgLjczIDAgLjkyLS4xYTEgMSAwIDAgMCAuMzctLjM3Yy4xLS4xOS4xLS40My4xLS45MnYtMi43NHEwLS4xNi0uMDItLjI0bC0uMDYtLjE0LS4xOC0uMTYtLjctLjU2cS0uMTUtLjEzLS4xOC0uMmEuMi4yIDAgMCAxIDAtLjE1cS4wMi0uMDYuMTktLjJsLjctLjU2LjE3LS4xNi4wNi0uMTQuMDItLjIzVjYuMjVjMC0uNDkgMC0uNzMtLjEtLjkyYTEgMSAwIDAgMC0uMzctLjM3Yy0uMTktLjEtLjQzLS4xLS45Mi0uMVoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGcgY2xpcC1wYXRoPSJ1cmwoIzFwYXNzd29yZC1kYXJrLWNsaXAwXzM4NTZfMTM0MTI2KSI+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xNiA4QTggOCAwIDEgMCAwIDhhOCA4IDAgMCAwIDE2IDBaTTYuNTMyIDMuNDk0Yy0uMDUxLjEtLjA1MS4yMy0uMDUxLjQ5djIuMDU0YzAgLjA2NSAwIC4wOTguMDA4LjEyOC4wMDguMDI2LjAyLjA1Mi4wMzYuMDc0YS41MDMuNTAzIDAgMCAwIC4wOTMuMDg3bC41NC40MzhjLjA2LjA1LjA5MS4wNzQuMTAyLjEwNGEuMTEuMTEgMCAwIDEgMCAuMDhjLS4wMS4wMy0uMDQxLjA1NS0uMTAyLjEwNWwtLjU0LjQzOGEuNDUuNDUgMCAwIDAtLjA5My4wODcuMjMyLjIzMiAwIDAgMC0uMDM2LjA3NGMtLjAwOC4wMy0uMDA4LjA2Mi0uMDA4LjEyN3Y0LjIzNmMwIC4yNiAwIC4zOS4wNS40OWEuNDY0LjQ2NCAwIDAgMCAuMjA0LjIwM2MuMS4wNS4yMy4wNS40OS4wNWgxLjU1Yy4yNiAwIC4zOSAwIC40OS0uMDVhLjQ2NC40NjQgMCAwIDAgLjIwMy0uMjAzYy4wNTEtLjEuMDUxLS4yMy4wNTEtLjQ5VjkuOTYyYzAtLjA2NSAwLS4wOTgtLjAwOC0uMTI4YS4yMzMuMjMzIDAgMCAwLS4wMzYtLjA3NC41MTIuNTEyIDAgMCAwLS4wOTMtLjA4N2wtLjU0LS40MzhjLS4wNi0uMDUtLjA5MS0uMDc0LS4xMDItLjEwNGEuMTE2LjExNiAwIDAgMSAwLS4wOGMuMDExLS4wMy4wNDEtLjA1NS4xMDItLjEwNWwuNTQtLjQzOGEuNDUuNDUgMCAwIDAgLjA5My0uMDg3LjIzMy4yMzMgMCAwIDAgLjAzNi0uMDc0Yy4wMDgtLjAzLjAwOC0uMDYyLjAwOC0uMTI3VjMuOTg0YzAtLjI2IDAtLjM5LS4wNS0uNDlhLjQ2NS40NjUgMCAwIDAtLjIwNC0uMjAzYy0uMS0uMDUtLjIzLS4wNS0uNDktLjA1aC0xLjU1Yy0uMjYgMC0uMzkgMC0uNDkuMDVhLjQ2NS40NjUgMCAwIDAtLjIwMy4yMDNaIiBmaWxsPSIjRkZGRUZCIi8+PC9nPjxkZWZzPjxjbGlwUGF0aCBpZD0iMXBhc3N3b3JkLWRhcmstY2xpcDBfMzg1Nl8xMzQxMjYiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0wIDBoMTZ2MTZIMHoiLz48L2NsaXBQYXRoPjwvZGVmcz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMGExMiAxMiAwIDEgMSAwIDI0IDEyIDEyIDAgMCAxIDAtMjRtLS45IDQuODZjLS40OCAwLS43MiAwLS45LjFhMSAxIDAgMCAwLS4zOC4zN2MtLjEuMTktLjEuNDMtLjEuOTJ2Mi43NHEwIC4xNi4wMi4yNHQuMDYuMTRsLjE4LjE2LjcuNTZxLjE1LjEzLjE4LjJhLjIuMiAwIDAgMSAwIC4xNWMtLjAyLjA2LS4wOC4xLS4xOS4ybC0uNy41Ni0uMTcuMTYtLjA2LjE0LS4wMi4yNHY2LjAxYzAgLjQ5IDAgLjczLjEuOTJhMSAxIDAgMCAwIC4zNy4zN2MuMTkuMS40My4xLjkyLjFoMS43OGMuNDkgMCAuNzMgMCAuOTItLjFhMSAxIDAgMCAwIC4zNy0uMzdjLjEtLjE5LjEtLjQzLjEtLjkydi0yLjc0cTAtLjE2LS4wMi0uMjRsLS4wNi0uMTQtLjE4LS4xNi0uNy0uNTZxLS4xNS0uMTMtLjE4LS4yYS4yLjIgMCAwIDEgMC0uMTVxLjAyLS4wNi4xOS0uMmwuNy0uNTYuMTctLjE2LjA2LS4xNC4wMi0uMjNWNi4yNWMwLS40OSAwLS43My0uMS0uOTJhMSAxIDAgMCAwLS4zNy0uMzdjLS4xOS0uMS0uNDMtLjEtLjkyLS4xWiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type Logo1passwordProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** 1Password, brand colour #145FE4. */
export function Logo1password({ size = 48, variant = "icon", color = "currentColor", alt = "1Password", style, ...props }: Logo1passwordProps) {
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

export default Logo1password;
