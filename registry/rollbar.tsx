// Rollbar logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIxNCI+PHBhdGggZmlsbD0iIzNjNzJmZiIgZD0iTTI1NiA2LjM1NGE3IDcgMCAwIDAtLjEyMy0xLjIyNmMwLS4xMjMtLjA2MS0uMjMzLS4wOTgtLjM1NnMtLjE2LS41NTItLjI1Ny0uODIybC0uMTg0LS4zOTJhNS40IDUuNCAwIDAgMC0uMzkzLS42NzRjLS4wODYtLjEzNS0uMTcxLS4yNy0uMjctLjQwNWwtLjE3MS0uMjMzYy0uMDk4LS4xMS0uMjA5LS4xOTYtLjMwNy0uMjk1bC0uMjQ1LS4yOTQtLjE5Ni0uMTM1YTYgNiAwIDAgMC0uNTY0LS40MjlsLS40NzktLjMwN2E2IDYgMCAwIDAtLjY1LS4yOTRsLS41MTUtLjIwOGMtLjIzMy0uMDc0LS40NzgtLjExLS43MS0uMTZsLS41MjgtLjExYTcgNyAwIDAgMC0uODcxIDBoLS40OWMtMy4yODcuMjk0LTQ2LjcxMiA0LjQ0LTk1LjUyIDI2LjIwNy0yOS4zMSAxMy4wMzYtNTEuOTk4IDMzLjA1LTY2LjI3MiA1Ny4zNDRsLTMuNjggMS41OTRDMzEuMjIzIDEwOC40ODQgMCAxNTMuODIyIDAgMjA2LjQ0NXYuODgzYTYuMzYgNi4zNiAwIDAgMCAzLjY3OSA1Ljc2NCA2LjQ1IDYuNDUgMCAwIDAgMi42ODYuNTg4aDE3My40NjdxLjUwNi4wMDIgMS4wMDUtLjA4NWwuNDQyLS4xMWMuMjA4LS4wNjIuNDE3LS4wOTkuNjI1LS4xNzNzLjMwNy0uMTQ3LjQ2Ni0uMjIuMzY4LS4xNDcuNTQtLjI0NnEuNDg2LS4yODYuOTItLjY1bDY5LjkwMS01OC45MzhhNi4zMyA2LjMzIDAgMCAwIDIuMjU3LTQuOTA1VjYuMzU0em0tNjMuMjA2IDE4MS42MzQtNi43MDggNS42NTRWNjguMjQ4bDU3LjE5Ny00OC4yMDh2MTI1LjM5NHpNNzguNTk3IDE1NC43NDJoOTQuNzcydjQ2LjIyMUgyMy43NTR6TTE1OC41OSAzNy44NDdhMzI3LjcgMzI3LjcgMCAwIDEgNjkuNjY5LTIxLjc5M2wtNTEuMTI2IDQzLjEwN2EzMjQuMyAzMjQuMyAwIDAgMC02OS4yMTUgMTYuMjk4YzEyLjY1NS0xNS40NTIgMjkuNzI2LTI4LjI2OCA1MC42NzItMzcuNjEyTTk1Ljc2NSA5My43NDRhMzI4LjIgMzI4LjIgMCAwIDEgNzcuNjA0LTIxLjI3OHY2OS41NTlIODIuNzY2YTExMi40IDExMi40IDAgMCAxIDEzLTQ4LjI4MW0tMTcuNDUgOC4xMThhMTI2IDEyNiAwIDAgMC04LjQxMyA0My41NDhMMTMuNDkgMTkzLjAxNmM0LjI2OC0zOC42NzkgMjcuMjM3LTcxLjAzIDY0LjgyNS05MS4xNTQiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjQgMi41OGEuNTk1LjU5NSAwIDAgMC0uNDg0LS41ODVjLS4wNTgtLjAxNi0uMTE4LS4wMS0uMTc3LS4wMS0uMzA4LjAyOC00LjM4LjQxNi04Ljk1NSAyLjQ1N0MxMS42MzYgNS42NjQgOS41MDkgNy41NCA4LjE3IDkuODE4bC0uMzQ1LjE1QzIuOTI3IDEyLjE1MyAwIDE2LjQwNCAwIDIxLjMzN3YuMDgzYzAgLjMzOS4yNzkuNTk1LjU5Ny41OTVoMTYuMjYyYS42LjYgMCAwIDAgLjM3NS0uMTM5bDYuNTUzLTUuNTI1YS42LjYgMCAwIDAgLjIxMi0uNDZ6bS02LjU1NCAxNy41NThWOC4zODJsNS4zNjItNC41MnYxMS43NTZaTTcuMzY4IDE2LjQ5aDguODg1djQuMzMzSDIuMjI3Wm03LjUtMTAuOTU5QTMwLjcgMzAuNyAwIDAgMSAyMS40IDMuNDg5TDE2LjYwNiA3LjUzYTMwLjQgMzAuNCAwIDAgMC02LjQ4OSAxLjUyOGMxLjE4Ny0xLjQ0OSAyLjc4Ny0yLjY1IDQuNzUtMy41MjZabS01Ljg5IDUuMjRhMzAuOCAzMC44IDAgMCAxIDcuMjc1LTEuOTk1VjE1LjNINy43NmExMC41IDEwLjUgMCAwIDEgMS4yMTktNC41MjdtLTEuNjM2Ljc2MWExMS44IDExLjggMCAwIDAtLjc4OSA0LjA4M0wxLjI2NiAyMC4wOGMuNC0zLjYyNiAyLjU1My02LjY1OSA2LjA3Ny04LjU0NiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type RollbarLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Rollbar, brand colour #3569F3. */
export function RollbarLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Rollbar", style, ...props }: RollbarLogoProps) {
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

export default RollbarLogo;
