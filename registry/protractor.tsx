// Protractor logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2UyMzIzNyIgZD0iTTI1NiAxMjhjMCA3MC42OTItNTcuMzA4IDEyOC0xMjggMTI4UzAgMTk4LjY5MiAwIDEyOCA1Ny4zMDggMCAxMjggMHMxMjggNTcuMzA4IDEyOCAxMjgiLz48cGF0aCBmaWxsPSIjYjUyZTMxIiBkPSJNMjU2IDEyOGMwLS40MTYtLjAyNy0uODI1LS4wMzEtMS4yNC0yNS41NzgtMjQuNjU4LTUxLjQ0NC00OS42MzMtNTIuMTctNTAuNDkyLTE4LjAzMi0yMS4zMzgtNDQuOTkxLTM0Ljg4OC03NS4xMTUtMzQuODg4LTU0LjI4OCAwLTk4LjI5OCA0NC4wMS05OC4yOTggOTguMjk4IDAgNy41MS44NyAxNC44MTQgMi40NjYgMjEuODQgMzUuNjI5IDM3LjUzNiA2OC43NjUgNzEuNjcyIDkzLjU2NSA5NC40NDIuNTI5LjAwNyAxLjA1Mi4wNCAxLjU4My4wNCA3MC42OTIgMCAxMjgtNTcuMzA3IDEyOC0xMjgiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTkxLjg3MiAxMzguMjU1SDY2LjAwN2MtLjAwMS0uMTctLjAxMi0uMzM5LS4wMTItLjUxIDAtMzQuNzY0IDI4LjE4LTYyLjk0NSA2Mi45NDUtNjIuOTQ1IDM0Ljc2MyAwIDYyLjk0NSAyOC4xODEgNjIuOTQ1IDYyLjk0NSAwIC4xNzEtLjAxMi4zNC0uMDEzLjUxbTE0Ljg5NC0yLjg0OWgyMC4xMDljLTEuMDgyLTI1LjI5Mi0xMS43MTItNDguMTA2LTI4LjM5LTY0LjkyOEwxODQuNiA4NC4zNjVsLTMuMzU4LTMuMzU3IDEzLjgyLTEzLjgyYy0xNy4wMy0xNS42MDQtMzkuNTgtMjUuMjYtNjQuMzgtMjUuNzU4djE3Ljg5M2gtNC43NDdWNDEuNDVjLTI0LjgxNS42ODQtNDcuMzI2IDEwLjU1LTY0LjI2IDI2LjM0bDEyLjY0MiAxMi42NDItMy4zNTcgMy4zNTdMNTguMjgyIDcxLjExYy0xNi4zMjYgMTYuNzYtMjYuNzE4IDM5LjMxNS0yNy43ODggNjQuMjk2aDE4LjQwOXY0Ljc0OEgzMC40YTk4LjUgOTguNSAwIDAgMCAyLjQ1MiAyMS4zNjVoMTkxLjY2NmE5OC42IDk4LjYgMCAwIDAgMi40NTItMjEuMzY1aC0yMC4yMDR6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMEM1LjM3IDAgMCA1LjM3MiAwIDEyczUuMzcxIDEyIDEyIDEyIDEyLTUuMzcyIDEyLTEyUzE4LjYyNyAwIDEyIDBtLS4yNzMgMy43ODl2MS43MWguNTQ1di0xLjcxYTkuMDYgOS4wNiAwIDAgMSA1Ljk2MSAyLjQ2OGwtMS4yNzcgMS4yNzguMzg2LjM4NiAxLjI3Ny0xLjI3OGE5LjA2IDkuMDYgMCAwIDEgMi40NjkgNS45NmgtMS43MXYuNTQ2aDEuNzE3djIuMDAxSDIuOTA1di0ySDQuNjJ2LS41NDZIMi45MWE5LjA2IDkuMDYgMCAwIDEgMi40NjktNS45Nkw2LjY1OCA3LjkybC4zODYtLjM4Ni0xLjI3OC0xLjI3OGE5LjA2IDkuMDYgMCAwIDEgNS45Ni0yLjQ2OHpNMTIgNi45NjVhNS45MSA1LjkxIDAgMCAwLTUuOTEzIDUuOTEyaDExLjgyNEE1LjkxIDUuOTEgMCAwIDAgMTIgNi45NjUiLz48L3N2Zz4K\") center / contain no-repeat";

export type ProtractorLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Protractor, brand colour #ED163A. */
export function ProtractorLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Protractor", style, ...props }: ProtractorLogoProps) {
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

export default ProtractorLogo;
