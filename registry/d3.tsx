// D3 logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI0MyI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJkMy1hIiB4MT0iLTgyLjY0JSIgeDI9IjEwMy43NyUiIHkxPSItOTIuODIlIiB5Mj0iMTA2LjA0JSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2Y5YTAzYyIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2Y3OTc0ZSIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJkMy1iIiB4MT0iLTI1OC45MiUiIHgyPSI5Ny42MiUiIHkxPSItMjQ4Ljk3JSIgeTI9Ijk4Ljc3JSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2Y5YTAzYyIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2Y3OTc0ZSIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJkMy1jIiB4MT0iLTIyMy4xNiUiIHgyPSI5NC4wMyUiIHkxPSItMjYxLjk3JSIgeTI9IjEwMS42OSUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNmOWEwM2MiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNmNzk3NGUiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0iZDMtZCIgeDE9IjExLjM0JSIgeDI9IjgyLjUlIiB5MT0iLTEuODIlIiB5Mj0iOTIuMTElIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjZjI2ZDU4Ii8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjZjlhMDNjIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9ImQzLWUiIHgxPSIxNS44NCUiIHgyPSIxMjAuMTMlIiB5MT0iMy44NiUiIHkyPSI3Mi4zOCUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNiODRlNTEiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNmNjhlNDgiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0iZDMtZiIgeDE9IjQ2Ljk4JSIgeDI9IjUxLjg4JSIgeTE9IjIzLjQ3JSIgeTI9IjE0Ny4zOSUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNmOWEwM2MiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNmNzk3NGUiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBmaWxsPSJ1cmwoI2QzLWEpIiBkPSJNMjU1LjUyIDE3NS42MnEuMTgtMS42OC4yNi0zLjM3Yy4wOC0xLjM0LTgwLjU2LTc3Ljg1LTgwLjU2LTc3Ljg1aC0xLjkzczgxLjc0IDg2LjIxIDgyLjIzIDgxLjIyIi8+PHBhdGggZmlsbD0idXJsKCNkMy1iKSIgZD0ibTgzLjQ3IDE0OS4wOC0uMzIuNy0uMzUuNzRjLTIuNTcgNS4zNiAzNS45OSA0My4wNSAzOS4wOSAzOC40N2wuNDItLjYyLjQ3LS43YzIuNDgtMy43Ny0zOC4yLTQxLjA0LTM5LjMtMzguNiIvPjxwYXRoIGZpbGw9InVybCgjZDMtYykiIGQ9Ik0xMzcuOTYgMjAyLjA4Yy0uMTEuMjQtLjg5IDEuNTUtMS42IDIuMjUtLjEyLjI0IDM3LjY0IDM3LjY5IDM3LjY0IDM3LjY5aDMuNHMtMzUuNDQtMzguMzUtMzkuNDQtMzkuOTQiLz48cGF0aCBmaWxsPSJ1cmwoI2QzLWQpIiBkPSJNMjU1Ljg0IDE3MS41N2MtMS43NyAzOS4xNS0zNC4xNiA3MC40NS03My43MiA3MC40NWgtNS4zNWwtMzkuNTItMzguOTNjMy4yNS00LjU5IDYuMjctOS4zMyA4Ljk2LTE0LjI5aDM1LjljMTEuMzYgMCAyMC42LTkuMjMgMjAuNi0yMC42YTIwLjYgMjAuNiAwIDAgMC0yMC42LTIwLjU5aC0yMS4yNGExNDEgMTQxIDAgMCAwLS4wNy01My4yMkgxNzRsODEuNiA4MC40MnEuMTUtMS42MS4yMy0zLjI0TTIxLjQ3IDBIMHY1My4yMWgyMS40N2MzNy40OSAwIDY4IDMwLjUgNjggNjhhNjggNjggMCAwIDEtNi4zMiAyOC41N2wzOS4xNiAzOC42YTEyMC41IDEyMC41IDAgMCAwIDIwLjM4LTY3LjE3QzE0Mi42OSA1NC4zNyA4OC4zIDAgMjEuNDcgMCIvPjxwYXRoIGZpbGw9InVybCgjZDMtZSkiIGQ9Ik0xODIuMTIgMEg5NS4xOWExNDMgMTQzIDAgMCAxIDUwLjc5IDUzLjIxaDM2LjE0YTIwLjYgMjAuNiAwIDAgMSAyMC41OSAyMC42IDIwLjYgMjAuNiAwIDAgMS0yMC42IDIwLjU5SDE3NGw4MS42MSA4MC40MXEuMzEtMy4yNi4zMi02LjZhNzMuNCA3My40IDAgMCAwLTE3LjEzLTQ3LjIgNzMuNCA3My40IDAgMCAwIDE3LjEzLTQ3LjJjMC00MC43LTMzLjEtNzMuODEtNzMuOC03My44MSIvPjxwYXRoIGZpbGw9InVybCgjZDMtZikiIGQ9Ik0xNzYuNzcgMjQyLjAySDk1LjhhMTQzIDE0MyAwIDAgMCA0MS40NC0zOC45M3ptLTU0LjQ2LTUzLjY1LTM5LjE2LTM4LjU5YTY4LjEgNjguMSAwIDAgMS02MS42OCAzOS40MkgwdjUzLjIxaDIxLjQ3YzQyIDAgNzkuMDktMjEuNDkgMTAwLjg0LTU0LjA0Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTMuMzEyIDEyQzEzLjMxMiA1LjcxOCA4LjIyLjYyNSAxLjkzNy42MjVIMHY1aDEuOTM4YTYuMzc1IDYuMzc1IDAgMSAxIDAgMTIuNzVIMHY1aDEuOTM4YzYuMjgxIDAgMTEuMzc0LTUuMDkzIDExLjM3NC0xMS4zNzVNMjQgNy41NjNBNi45NCA2Ljk0IDAgMCAwIDE3LjA2Mi42MjVoLThhMTMuNCAxMy40IDAgMCAxIDQuNjg2IDVoMy4zMTRhMS45NCAxLjk0IDAgMCAxIDAgMy44NzZoLTEuOTM4YTEzLjQgMTMuNCAwIDAgMSAwIDVoMS45MzhhMS45NCAxLjk0IDAgMCAxIDAgMy44NzZoLTMuMzE0YTEzLjQgMTMuNCAwIDAgMS00LjY4NiA1aDhhNi45MzkgNi45MzkgMCAwIDAgNS4zMzMtMTEuMzc1QTYuOTUgNi45NSAwIDAgMCAyNCA3LjU2MyIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type D3LogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** D3, brand colour #F9A03C. */
export function D3Logo({ size = 48, variant = "icon", color = "currentColor", alt = "D3", style, ...props }: D3LogoProps) {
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

export default D3Logo;
