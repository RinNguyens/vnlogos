// Google Cloud Run logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIzMSI+PHBhdGggZmlsbD0iIzQyODVmNCIgZD0iTTc1LjM5IDBhMjMuMSAyMy4xIDAgMCAwLTE5LjcyIDExLjc2TDMuMDU0IDEwMi45OTVhMjIuOTYgMjIuOTYgMCAwIDAgMCAyMi44NzlsNTIuNTk4IDkxLjk5N2EyMy41NCAyMy41NCAwIDAgMCAxOS43MTkgMTIuMThoMTA1LjIxNmEyMy40NiAyMy40NiAwIDAgMCAxOS43NC0xMi4xMmw1Mi41OTgtOTEuNDc3YTIzLjQ0IDIzLjQ0IDAgMCAwIDMuMDc0LTExLjYxYzAtNC4wMDQtMS4wMjUtOC4wMS0zLjA3NC0xMS42MUwyMDAuMzI2IDExLjc2QTIzLjEyIDIzLjEyIDAgMCAwIDE4MC42MDYgMHoiLz48cGF0aCBmaWxsLW9wYWNpdHk9Ii4wNyIgZD0ibTIzNi40OTUgMTU1LjAyNy0zNi4xNyA2Mi45MDVhMjMuNDYgMjMuNDYgMCAwIDEtMTkuNzM5IDEyLjEySDE0MC41MWwtNTguNDcyLTU4Ljk5NSAxNy4yMzgtNTUuNTgzLTE3LjIzOC01Ni4yMiAxNy43MDUgMTEuODkzIDIzLjgwNiAyNC4wMTktMTEuMTItMzUuOTEyIDgzLjM3NSA1Ni4wMDh6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0ibTgyLjAzOCA1OS4yNTQgMTcuNzA1IDExLjg5MyAxMy44OCA0NC42MTgtMTMuNjMzIDQzLjI3OC0xNy45NTIgMTIuMDE0IDE3LjM0My01NS43OTZ6bTQ1LjM0NyAxOS44MzYgOC41OTMgMjcuNzkyaDMyLjk4OXptNjguNDIgMzYuMTcyLTgzLjM3NiA1NS43OTUgMTcuMzQzLTU1Ljc5NS0xNy4zNDMtNTYuMDA4eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIzMSI+PHBhdGggZmlsbD0iIzQyODVmNCIgZD0iTTc1LjM5IDBhMjMuMSAyMy4xIDAgMCAwLTE5LjcyIDExLjc2TDMuMDU0IDEwMi45OTVhMjIuOTYgMjIuOTYgMCAwIDAgMCAyMi44NzlsNTIuNTk4IDkxLjk5N2EyMy41NCAyMy41NCAwIDAgMCAxOS43MTkgMTIuMThoMTA1LjIxNmEyMy40NiAyMy40NiAwIDAgMCAxOS43NC0xMi4xMmw1Mi41OTgtOTEuNDc3YTIzLjQ0IDIzLjQ0IDAgMCAwIDMuMDc0LTExLjYxYzAtNC4wMDQtMS4wMjUtOC4wMS0zLjA3NC0xMS42MUwyMDAuMzI2IDExLjc2QTIzLjEyIDIzLjEyIDAgMCAwIDE4MC42MDYgMHoiLz48cGF0aCBmaWxsLW9wYWNpdHk9Ii4wNyIgZD0ibTIzNi40OTUgMTU1LjAyNy0zNi4xNyA2Mi45MDVhMjMuNDYgMjMuNDYgMCAwIDEtMTkuNzM5IDEyLjEySDE0MC41MWwtNTguNDcyLTU4Ljk5NSAxNy4yMzgtNTUuNTgzLTE3LjIzOC01Ni4yMiAxNy43MDUgMTEuODkzIDIzLjgwNiAyNC4wMTktMTEuMTItMzUuOTEyIDgzLjM3NSA1Ni4wMDh6Ii8+PHBhdGggZmlsbD0iIzBhMGEwYSIgZD0ibTgyLjAzOCA1OS4yNTQgMTcuNzA1IDExLjg5MyAxMy44OCA0NC42MTgtMTMuNjMzIDQzLjI3OC0xNy45NTIgMTIuMDE0IDE3LjM0My01NS43OTZ6bTQ1LjM0NyAxOS44MzYgOC41OTMgMjcuNzkyaDMyLjk4OXptNjguNDIgMzYuMTcyLTgzLjM3NiA1NS43OTUgMTcuMzQzLTU1Ljc5NS0xNy4zNDMtNTYuMDA4eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjMxIj48ZGVmcz48bWFzayBpZD0iZ29vZ2xlLWNsb3VkLXJ1bi1tb25vLWN1dCIgbWFza1VuaXRzPSJ1c2VyU3BhY2VPblVzZSIgeD0iMCIgeT0iMCIgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyMzEiPjxnIGZpbGw9IiMwMDAiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik03NS4zOSAwYTIzLjEgMjMuMSAwIDAgMC0xOS43MiAxMS43NkwzLjA1NCAxMDIuOTk1YTIyLjk2IDIyLjk2IDAgMCAwIDAgMjIuODc5bDUyLjU5OCA5MS45OTdhMjMuNTQgMjMuNTQgMCAwIDAgMTkuNzE5IDEyLjE4aDEwNS4yMTZhMjMuNDYgMjMuNDYgMCAwIDAgMTkuNzQtMTIuMTJsNTIuNTk4LTkxLjQ3N2EyMy40NCAyMy40NCAwIDAgMCAzLjA3NC0xMS42MWMwLTQuMDA0LTEuMDI1LTguMDEtMy4wNzQtMTEuNjFMMjAwLjMyNiAxMS43NkEyMy4xMiAyMy4xMiAwIDAgMCAxODAuNjA2IDB6Ii8+PHBhdGggZmlsbC1vcGFjaXR5PSIuMDciIGQ9Im0yMzYuNDk1IDE1NS4wMjctMzYuMTcgNjIuOTA1YTIzLjQ2IDIzLjQ2IDAgMCAxLTE5LjczOSAxMi4xMkgxNDAuNTFsLTU4LjQ3Mi01OC45OTUgMTcuMjM4LTU1LjU4My0xNy4yMzgtNTYuMjIgMTcuNzA1IDExLjg5MyAyMy44MDYgMjQuMDE5LTExLjEyLTM1LjkxMiA4My4zNzUgNTYuMDA4eiIvPjxwYXRoIGZpbGw9IiMwMDAiIGQ9Im04Mi4wMzggNTkuMjU0IDE3LjcwNSAxMS44OTMgMTMuODggNDQuNjE4LTEzLjYzMyA0My4yNzgtMTcuOTUyIDEyLjAxNCAxNy4zNDMtNTUuNzk2em00NS4zNDcgMTkuODM2IDguNTkzIDI3Ljc5MmgzMi45ODl6bTY4LjQyIDM2LjE3Mi04My4zNzYgNTUuNzk1IDE3LjM0My01NS43OTUtMTcuMzQzLTU2LjAwOHoiLz48L2c+PC9tYXNrPjwvZGVmcz48cmVjdCB4PSIwIiB5PSIwIiB3aWR0aD0iMjU2IiBoZWlnaHQ9IjIzMSIgZmlsbD0iY3VycmVudENvbG9yIiBtYXNrPSJ1cmwoI2dvb2dsZS1jbG91ZC1ydW4tbW9uby1jdXQpIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type GoogleCloudRunLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Google Cloud Run, brand colour #4285F4. */
export function GoogleCloudRunLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Google Cloud Run", style, ...props }: GoogleCloudRunLogoProps) {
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

export default GoogleCloudRunLogo;
