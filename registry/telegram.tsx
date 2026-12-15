// Telegram logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPlRlbGVncmFtPC90aXRsZT48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9InRlbGVncmFtLWEiIHgxPSI1MCUiIHgyPSI1MCUiIHkxPSIwJSIgeTI9IjEwMCUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiMyYWFiZWUiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiMyMjllZDkiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBmaWxsPSJ1cmwoI3RlbGVncmFtLWEpIiBkPSJNMTI4IDBhMTI4IDEyOCAwIDAgMC05MC41IDM3LjVBMTI4IDEyOCAwIDAgMCAwIDEyOCAxMjggMTI4IDAgMSAwIDEyOCAwIi8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTU4IDEyNi42cTU2LTI0LjMgNzQuNi0zMi4xYzM1LjUtMTQuOCA0My0xNy40IDQ3LjctMTcuNCAxLjEgMCAzLjUuMiA1IDEuNCAxLjMgMSAxLjYgMi41IDEuOCAzLjVzLjQgMy4zLjIgNWMtMS45IDIwLjMtMTAuMiA2OS40LTE0LjUgOTItMS44IDkuNy01LjMgMTIuOS04LjcgMTMuMi03LjUuNy0xMy4xLTUtMjAuMy05LjYtMTEuMy03LjQtMTcuNi0xMi0yOC42LTE5LjItMTIuNi04LjMtNC40LTEzIDIuOC0yMC40IDEuOS0yIDM0LjYtMzEuOCAzNS4zLTM0LjUgMC0uMy4xLTEuNi0uNi0yLjItLjgtLjctMS45LS41LTIuNy0uM2ExMzIyIDEzMjIgMCAwIDAtNTQgMzUuNyAyNCAyNCAwIDAgMS0xMy45IDUuMSA5MiA5MiAwIDAgMS0xOS45LTQuN2MtOC0yLjYtMTQuMy00LTEzLjgtOC40cS41LTMuNCA5LjUtNyIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuOTQgMEExMiAxMiAwIDAgMCAwIDEyYTEyIDEyIDAgMCAwIDEyIDEyIDEyIDEyIDAgMCAwIDEyLTEyQTEyIDEyIDAgMCAwIDEyIDB6bTQuOTcgNy4yMmMuMSAwIC4zMi4wMy40Ni4xNGEuNS41IDAgMCAxIC4xNy4zM2MuMDIuMS4wNC4zLjAyLjQ3LS4xOCAxLjktLjk2IDYuNS0xLjM2IDguNjMtLjE3LjktLjUgMS4yLS44MiAxLjIzLS43LjA2LTEuMjItLjQ2LTEuOS0uOS0xLjA1LS43LTEuNjUtMS4xMy0yLjY4LTEuOC0xLjE4LS43OC0uNDEtMS4yMS4yNi0xLjkxLjE4LS4xOSAzLjI1LTIuOTggMy4zLTMuMjMuMDItLjA0LjAyLS4xNS0uMDUtLjIycy0uMTctLjA0LS4yNS0uMDJxLS4xNi4wNC01LjA2IDMuMzUtLjcyLjQ5LTEuMy40OGE5IDkgMCAwIDEtMS44Ni0uNDRjLS43Ni0uMjUtMS4zNS0uMzgtMS4zLS44cS4wNC0uMzIuOS0uNjYgNS4yNC0yLjI4IDYuOTktMy4wMWMzLjMzLTEuMzkgNC4wMy0xLjYzIDQuNDgtMS42NCIvPjwvc3ZnPgo=\") center / contain no-repeat";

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
