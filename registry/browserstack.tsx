// BrowserStack logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGRlZnM+PHJhZGlhbEdyYWRpZW50IGlkPSJicm93c2Vyc3RhY2stYSIgY3g9IjUwLjE0MSUiIGN5PSI1MC4wMDMlIiByPSI1MC4xMTklIiBmeD0iNTAuMTQxJSIgZnk9IjUwLjAwMyUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiM3OTc5NzkiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiM0YzRjNGMiLz48L3JhZGlhbEdyYWRpZW50PjwvZGVmcz48Y2lyY2xlIGN4PSIxMjcuOTQ5IiBjeT0iMTI4LjYwMyIgcj0iMTI3LjM5NyIgZmlsbD0iI2Y1YmI2MCIvPjxjaXJjbGUgY3g9IjExNC45NjEiIGN5PSIxMTUuNjE1IiByPSIxMTQuNjg1IiBmaWxsPSIjZTg2ZjMyIi8+PGNpcmNsZSBjeD0iMTMwLjE2IiBjeT0iMTAwLjQxNiIgcj0iOTkuNDg1IiBmaWxsPSIjZTUzZDQyIi8+PGNpcmNsZSBjeD0iMTM4LjE3NCIgY3k9IjEwOC40MyIgcj0iOTEuNDcxIiBmaWxsPSIjYmZkMTQxIi8+PGNpcmNsZSBjeD0iMTMxLjU0MiIgY3k9IjExNS4wNjIiIHI9Ijg0LjgzOSIgZmlsbD0iIzZkYjY0YyIvPjxjaXJjbGUgY3g9IjExOC4wMDEiIGN5PSIxMDEuNzk4IiByPSI3MS4yOTgiIGZpbGw9IiNhZmRiZTciLz48Y2lyY2xlIGN4PSIxMjkuNjA3IiBjeT0iODkuOTE1IiByPSI1OS42OTEiIGZpbGw9IiM1N2JhZGYiLz48Y2lyY2xlIGN4PSIxMzcuMDY5IiBjeT0iOTcuMzc2IiByPSI1Mi41MDYiIGZpbGw9IiMwMmIyZDYiLz48Y2lyY2xlIGN4PSIxMjkuMzMxIiBjeT0iMTA0LjgzNyIgcj0iNDQuNzY4IiBmaWxsPSJ1cmwoI2Jyb3dzZXJzdGFjay1hKSIvPjxjaXJjbGUgY3g9IjEyOS4zMzEiIGN5PSIxMDQuODM3IiByPSI0NC43NjgiIGZpbGw9IiMyMzFmMjAiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTQxLjA4OCA5OC45NzFjNC40MzkgMS45OTIgMTAuNTYtMi4wMTYgMTMuNjcyLTguOTUxczIuMDM2LTE0LjE3My0yLjQwMi0xNi4xNjRjLTQuNDQtMS45OTItMTAuNTYgMi4wMTYtMTMuNjcyIDguOTUxcy0yLjAzNyAxNC4xNzMgMi40MDIgMTYuMTY0Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGRlZnM+PHJhZGlhbEdyYWRpZW50IGlkPSJicm93c2Vyc3RhY2stYSIgY3g9IjUwLjE0MSUiIGN5PSI1MC4wMDMlIiByPSI1MC4xMTklIiBmeD0iNTAuMTQxJSIgZnk9IjUwLjAwMyUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiM3OTc5NzkiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNmZmZmZmYiLz48L3JhZGlhbEdyYWRpZW50PjwvZGVmcz48Y2lyY2xlIGN4PSIxMjcuOTQ5IiBjeT0iMTI4LjYwMyIgcj0iMTI3LjM5NyIgZmlsbD0iI2Y1YmI2MCIvPjxjaXJjbGUgY3g9IjExNC45NjEiIGN5PSIxMTUuNjE1IiByPSIxMTQuNjg1IiBmaWxsPSIjZTg2ZjMyIi8+PGNpcmNsZSBjeD0iMTMwLjE2IiBjeT0iMTAwLjQxNiIgcj0iOTkuNDg1IiBmaWxsPSIjZTUzZDQyIi8+PGNpcmNsZSBjeD0iMTM4LjE3NCIgY3k9IjEwOC40MyIgcj0iOTEuNDcxIiBmaWxsPSIjYmZkMTQxIi8+PGNpcmNsZSBjeD0iMTMxLjU0MiIgY3k9IjExNS4wNjIiIHI9Ijg0LjgzOSIgZmlsbD0iIzZkYjY0YyIvPjxjaXJjbGUgY3g9IjExOC4wMDEiIGN5PSIxMDEuNzk4IiByPSI3MS4yOTgiIGZpbGw9IiNhZmRiZTciLz48Y2lyY2xlIGN4PSIxMjkuNjA3IiBjeT0iODkuOTE1IiByPSI1OS42OTEiIGZpbGw9IiM1N2JhZGYiLz48Y2lyY2xlIGN4PSIxMzcuMDY5IiBjeT0iOTcuMzc2IiByPSI1Mi41MDYiIGZpbGw9IiMwMmIyZDYiLz48Y2lyY2xlIGN4PSIxMjkuMzMxIiBjeT0iMTA0LjgzNyIgcj0iNDQuNzY4IiBmaWxsPSJ1cmwoI2Jyb3dzZXJzdGFjay1hKSIvPjxjaXJjbGUgY3g9IjEyOS4zMzEiIGN5PSIxMDQuODM3IiByPSI0NC43NjgiIGZpbGw9IiNmZmZmZmYiLz48cGF0aCBmaWxsPSIjMGEwYTBhIiBkPSJNMTQxLjA4OCA5OC45NzFjNC40MzkgMS45OTIgMTAuNTYtMi4wMTYgMTMuNjcyLTguOTUxczIuMDM2LTE0LjE3My0yLjQwMi0xNi4xNjRjLTQuNDQtMS45OTItMTAuNTYgMi4wMTYtMTMuNjcyIDguOTUxcy0yLjAzNyAxNC4xNzMgMi40MDIgMTYuMTY0Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48ZGVmcz48bWFzayBpZD0iYnJvd3NlcnN0YWNrLW1vbm8tY3V0IiB3aWR0aD0iMjU2IiBoZWlnaHQ9IjI1NiIgeD0iMCIgeT0iMCIgbWFza1VuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PGNpcmNsZSBjeD0iMTI3Ljk0OSIgY3k9IjEyOC42MDMiIHI9IjEyNy4zOTciIGZpbGw9IiNmZmYiLz48Y2lyY2xlIGN4PSIxMTQuOTYxIiBjeT0iMTE1LjYxNSIgcj0iMTE0LjY4NSIvPjxjaXJjbGUgY3g9IjEzMC4xNiIgY3k9IjEwMC40MTYiIHI9Ijk5LjQ4NSIvPjxjaXJjbGUgY3g9IjEzOC4xNzQiIGN5PSIxMDguNDMiIHI9IjkxLjQ3MSIgZmlsbD0iI2ZmZiIvPjxjaXJjbGUgY3g9IjEzMS41NDIiIGN5PSIxMTUuMDYyIiByPSI4NC44MzkiIGZpbGw9IiNmZmYiLz48Y2lyY2xlIGN4PSIxMTguMDAxIiBjeT0iMTAxLjc5OCIgcj0iNzEuMjk4IiBmaWxsPSIjZmZmIi8+PGNpcmNsZSBjeD0iMTI5LjYwNyIgY3k9Ijg5LjkxNSIgcj0iNTkuNjkxIiBmaWxsPSIjZmZmIi8+PGNpcmNsZSBjeD0iMTM3LjA2OSIgY3k9Ijk3LjM3NiIgcj0iNTIuNTA2IiBmaWxsPSIjZmZmIi8+PGNpcmNsZSBjeD0iMTI5LjMzMSIgY3k9IjEwNC44MzciIHI9IjQ0Ljc2OCIgZmlsbD0iI2ZmZiIvPjxjaXJjbGUgY3g9IjEyOS4zMzEiIGN5PSIxMDQuODM3IiByPSI0NC43NjgiLz48cGF0aCBkPSJNMTQxLjA4OCA5OC45NzFjNC40MzkgMS45OTIgMTAuNTYtMi4wMTYgMTMuNjcyLTguOTUxczIuMDM2LTE0LjE3My0yLjQwMi0xNi4xNjRjLTQuNDQtMS45OTItMTAuNTYgMi4wMTYtMTMuNjcyIDguOTUxcy0yLjAzNyAxNC4xNzMgMi40MDIgMTYuMTY0Ii8+PC9tYXNrPjwvZGVmcz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0wIDBoMjU2djI1NkgweiIgbWFzaz0idXJsKCNicm93c2Vyc3RhY2stbW9uby1jdXQpIi8+PC9zdmc+Cg==\") center / contain no-repeat";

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
