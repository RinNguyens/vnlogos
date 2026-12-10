// Telegram logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPlRlbGVncmFtPC90aXRsZT48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9InRlbGVncmFtLWEiIHgxPSI1MCUiIHgyPSI1MCUiIHkxPSIwJSIgeTI9IjEwMCUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiMyYWFiZWUiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiMyMjllZDkiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBmaWxsPSJ1cmwoI3RlbGVncmFtLWEpIiBkPSJNMTI4IDBDOTQuMDYgMCA2MS40OCAxMy40OTQgMzcuNSAzNy40OUExMjguMDQgMTI4LjA0IDAgMCAwIDAgMTI4YzAgMzMuOTM0IDEzLjUgNjYuNTE0IDM3LjUgOTAuNTFDNjEuNDggMjQyLjUwNiA5NC4wNiAyNTYgMTI4IDI1NnM2Ni41Mi0xMy40OTQgOTAuNS0zNy40OWMyNC0yMy45OTYgMzcuNS01Ni41NzYgMzcuNS05MC41MXMtMTMuNS02Ni41MTQtMzcuNS05MC41MUMxOTQuNTIgMTMuNDk0IDE2MS45NCAwIDEyOCAwIi8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTU3Ljk0IDEyNi42NDhxNTUuOTgtMjQuMzg0IDc0LjY0LTMyLjE1MmMzNS41Ni0xNC43ODYgNDIuOTQtMTcuMzU0IDQ3Ljc2LTE3LjQ0MSAxLjA2LS4wMTcgMy40Mi4yNDUgNC45NiAxLjQ5IDEuMjggMS4wNSAxLjY0IDIuNDcgMS44MiAzLjQ2Ny4xNi45OTYuMzggMy4yNjYuMiA1LjAzOC0xLjkyIDIwLjI0LTEwLjI2IDY5LjM1Ni0xNC41IDkyLjAyNi0xLjc4IDkuNTkyLTUuMzIgMTIuODA4LTguNzQgMTMuMTIyLTcuNDQuNjg0LTEzLjA4LTQuOTEyLTIwLjI4LTkuNjMtMTEuMjYtNy4zODYtMTcuNjItMTEuOTgyLTI4LjU2LTE5LjE4OC0xMi42NC04LjMyOC00LjQ0LTEyLjkwNiAyLjc2LTIwLjM4NiAxLjg4LTEuOTU4IDM0LjY0LTMxLjc0OCAzNS4yNi0zNC40NS4wOC0uMzM4LjE2LTEuNTk4LS42LTIuMjYyLS43NC0uNjY2LTEuODQtLjQzOC0yLjY0LS4yNTgtMS4xNC4yNTYtMTkuMTIgMTIuMTUyLTU0IDM1LjY4Ni01LjEgMy41MDgtOS43MiA1LjIxOC0xMy44OCA1LjEyOC00LjU2LS4wOTgtMTMuMzYtMi41ODQtMTkuOS00LjcwOC04LTIuNjA2LTE0LjM4LTMuOTg0LTEzLjgyLTguNDEuMjgtMi4zMDQgMy40Ni00LjY2MiA5LjUyLTcuMDcyIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuOTQ0IDBBMTIgMTIgMCAwIDAgMCAxMmExMiAxMiAwIDAgMCAxMiAxMiAxMiAxMiAwIDAgMCAxMi0xMkExMiAxMiAwIDAgMCAxMiAwem00Ljk2MiA3LjIyNGMuMS0uMDAyLjMyMS4wMjMuNDY1LjE0YS41LjUgMCAwIDEgLjE3MS4zMjVjLjAxNi4wOTMuMDM2LjMwNi4wMi40NzItLjE4IDEuODk4LS45NjIgNi41MDItMS4zNiA4LjYyNy0uMTY4LjktLjQ5OSAxLjIwMS0uODIgMS4yMy0uNjk2LjA2NS0xLjIyNS0uNDYtMS45LS45MDItMS4wNTYtLjY5My0xLjY1My0xLjEyNC0yLjY3OC0xLjgtMS4xODUtLjc4LS40MTctMS4yMS4yNTgtMS45MS4xNzctLjE4NCAzLjI0Ny0yLjk3NyAzLjMwNy0zLjIzLjAwNy0uMDMyLjAxNC0uMTUtLjA1Ni0uMjEycy0uMTc0LS4wNDEtLjI0OS0uMDI0cS0uMTU5LjAzNy01LjA2MSAzLjM0NS0uNzIuNDk1LTEuMzAyLjQ4Yy0uNDI4LS4wMDgtMS4yNTItLjI0MS0xLjg2NS0uNDQtLjc1Mi0uMjQ1LTEuMzQ5LS4zNzQtMS4yOTctLjc4OXEuMDQtLjMyNC44OTMtLjY2MyA1LjI0Ny0yLjI4NiA2Ljk5OC0zLjAxNGMzLjMzMi0xLjM4NiA0LjAyNS0xLjYyNyA0LjQ3Ni0xLjYzNSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type TelegramLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Telegram, brand colour #26A5E4. */
export function TelegramLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Telegram", style, ...props }: TelegramLogoProps) {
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

export default TelegramLogo;
