// BrowserStack logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGRlZnM+PHJhZGlhbEdyYWRpZW50IGlkPSJicm93c2Vyc3RhY2stYSIgY3g9IjUwLjElIiBjeT0iNTAlIiByPSI1MC4xJSIgZng9IjUwLjElIiBmeT0iNTAlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjNzk3OTc5Ii8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjNGM0YzRjIi8+PC9yYWRpYWxHcmFkaWVudD48L2RlZnM+PGNpcmNsZSBjeD0iMTI3LjkiIGN5PSIxMjguNiIgcj0iMTI3LjQiIGZpbGw9IiNmNWJiNjAiLz48Y2lyY2xlIGN4PSIxMTUiIGN5PSIxMTUuNiIgcj0iMTE0LjciIGZpbGw9IiNlODZmMzIiLz48Y2lyY2xlIGN4PSIxMzAuMiIgY3k9IjEwMC40IiByPSI5OS41IiBmaWxsPSIjZTUzZDQyIi8+PGNpcmNsZSBjeD0iMTM4LjIiIGN5PSIxMDguNCIgcj0iOTEuNSIgZmlsbD0iI2JmZDE0MSIvPjxjaXJjbGUgY3g9IjEzMS41IiBjeT0iMTE1LjEiIHI9Ijg0LjgiIGZpbGw9IiM2ZGI2NGMiLz48Y2lyY2xlIGN4PSIxMTgiIGN5PSIxMDEuOCIgcj0iNzEuMyIgZmlsbD0iI2FmZGJlNyIvPjxjaXJjbGUgY3g9IjEyOS42IiBjeT0iODkuOSIgcj0iNTkuNyIgZmlsbD0iIzU3YmFkZiIvPjxjaXJjbGUgY3g9IjEzNy4xIiBjeT0iOTcuNCIgcj0iNTIuNSIgZmlsbD0iIzAyYjJkNiIvPjxjaXJjbGUgY3g9IjEyOS4zIiBjeT0iMTA0LjgiIHI9IjQ0LjgiIGZpbGw9InVybCgjYnJvd3NlcnN0YWNrLWEpIi8+PGNpcmNsZSBjeD0iMTI5LjMiIGN5PSIxMDQuOCIgcj0iNDQuOCIgZmlsbD0iIzIzMWYyMCIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xNDEgOTljNC41IDIgMTAuNi0yIDEzLjgtOXMyLTE0LjItMi40LTE2LjEtMTAuNiAyLTEzLjcgOS0yIDE0IDIuNCAxNiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGRlZnM+PHJhZGlhbEdyYWRpZW50IGlkPSJicm93c2Vyc3RhY2stYSIgY3g9IjUwLjElIiBjeT0iNTAlIiByPSI1MC4xJSIgZng9IjUwLjElIiBmeT0iNTAlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjNzk3OTc5Ii8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjZmZmIi8+PC9yYWRpYWxHcmFkaWVudD48L2RlZnM+PGNpcmNsZSBjeD0iMTI3LjkiIGN5PSIxMjguNiIgcj0iMTI3LjQiIGZpbGw9IiNmNWJiNjAiLz48Y2lyY2xlIGN4PSIxMTUiIGN5PSIxMTUuNiIgcj0iMTE0LjciIGZpbGw9IiNlODZmMzIiLz48Y2lyY2xlIGN4PSIxMzAuMiIgY3k9IjEwMC40IiByPSI5OS41IiBmaWxsPSIjZTUzZDQyIi8+PGNpcmNsZSBjeD0iMTM4LjIiIGN5PSIxMDguNCIgcj0iOTEuNSIgZmlsbD0iI2JmZDE0MSIvPjxjaXJjbGUgY3g9IjEzMS41IiBjeT0iMTE1LjEiIHI9Ijg0LjgiIGZpbGw9IiM2ZGI2NGMiLz48Y2lyY2xlIGN4PSIxMTgiIGN5PSIxMDEuOCIgcj0iNzEuMyIgZmlsbD0iI2FmZGJlNyIvPjxjaXJjbGUgY3g9IjEyOS42IiBjeT0iODkuOSIgcj0iNTkuNyIgZmlsbD0iIzU3YmFkZiIvPjxjaXJjbGUgY3g9IjEzNy4xIiBjeT0iOTcuNCIgcj0iNTIuNSIgZmlsbD0iIzAyYjJkNiIvPjxjaXJjbGUgY3g9IjEyOS4zIiBjeT0iMTA0LjgiIHI9IjQ0LjgiIGZpbGw9InVybCgjYnJvd3NlcnN0YWNrLWEpIi8+PGNpcmNsZSBjeD0iMTI5LjMiIGN5PSIxMDQuOCIgcj0iNDQuOCIgZmlsbD0iI2ZmZiIvPjxwYXRoIGZpbGw9IiMwYTBhMGEiIGQ9Ik0xNDEgOTljNC41IDIgMTAuNi0yIDEzLjgtOXMyLTE0LjItMi40LTE2LjEtMTAuNiAyLTEzLjcgOS0yIDE0IDIuNCAxNiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48ZGVmcz48bWFzayBpZD0iYnJvd3NlcnN0YWNrLW1vbm8tY3V0IiB3aWR0aD0iMjU2IiBoZWlnaHQ9IjI1NiIgeD0iMCIgeT0iMCIgbWFza1VuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PGNpcmNsZSBjeD0iMTI3LjkiIGN5PSIxMjguNiIgcj0iMTI3LjQiIGZpbGw9IiNmZmYiLz48Y2lyY2xlIGN4PSIxMTUiIGN5PSIxMTUuNiIgcj0iMTE0LjciLz48Y2lyY2xlIGN4PSIxMzAuMiIgY3k9IjEwMC40IiByPSI5OS41Ii8+PGNpcmNsZSBjeD0iMTM4LjIiIGN5PSIxMDguNCIgcj0iOTEuNSIgZmlsbD0iI2ZmZiIvPjxjaXJjbGUgY3g9IjEzMS41IiBjeT0iMTE1LjEiIHI9Ijg0LjgiIGZpbGw9IiNmZmYiLz48Y2lyY2xlIGN4PSIxMTgiIGN5PSIxMDEuOCIgcj0iNzEuMyIgZmlsbD0iI2ZmZiIvPjxjaXJjbGUgY3g9IjEyOS42IiBjeT0iODkuOSIgcj0iNTkuNyIgZmlsbD0iI2ZmZiIvPjxjaXJjbGUgY3g9IjEzNy4xIiBjeT0iOTcuNCIgcj0iNTIuNSIgZmlsbD0iI2ZmZiIvPjxjaXJjbGUgY3g9IjEyOS4zIiBjeT0iMTA0LjgiIHI9IjQ0LjgiIGZpbGw9IiNmZmYiLz48Y2lyY2xlIGN4PSIxMjkuMyIgY3k9IjEwNC44IiByPSI0NC44Ii8+PHBhdGggZD0iTTE0MSA5OWM0LjUgMiAxMC42LTIgMTMuOC05czItMTQuMi0yLjQtMTYuMS0xMC42IDItMTMuNyA5LTIgMTQgMi40IDE2Ii8+PC9tYXNrPjwvZGVmcz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0wIDBoMjU2djI1NkgweiIgbWFzaz0idXJsKCNicm93c2Vyc3RhY2stbW9uby1jdXQpIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type BrowserstackLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** BrowserStack, brand colour #797979. */
export function BrowserstackLogo({ size = 48, variant = "icon", color = "currentColor", alt = "BrowserStack", style, ...props }: BrowserstackLogoProps) {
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

export default BrowserstackLogo;
