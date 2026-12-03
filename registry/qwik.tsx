// Qwik logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3MiI+PHRpdGxlPlF3aWs8L3RpdGxlPjxwYXRoIGZpbGw9IiMxOGI2ZjYiIGQ9Im0yMjQuODAzIDI3MS41NDgtNDguNzYtNDguNDgzLS43NDQuMTA3di0uNTMyTDcxLjYwNiAxMjAuMjUybDI1LjU1LTI0LjY2Ny0xNS4wMS04Ni4xMi03MS4yMjIgODguMjQ3Yy0xMi4xMzYgMTIuMjI2LTE0LjM3MiAzMi4xMDktNS42NDIgNDYuNzgxbDQ0LjUgNzMuNzg4YzYuODEzIDExLjM3NiAxOS4xNjMgMTguMTggMzIuNDcgMTguMDc0bDIyLjAzOC0uMjEzeiIvPjxwYXRoIGZpbGw9IiNhYzdlZjQiIGQ9Im0yNTEuNDE0IDk2LjAxLTkuNzk1LTE4LjA3NS01LjExLTkuMjUtMi4wMjMtMy42MTUtLjIxMi4yMTMtMjYuODI5LTQ2LjQ2M0MyMDAuNzM4IDcuMTI1IDE4OC4xNzYtLjEwNSAxNzQuNTUgMGwtMjMuNTI3LjYzOS03MC4xNTguMjEzYy0xMy4zMDcuMTA2LTI1LjQ0NCA3LjEyMy0zMi4xNTEgMTguNWwtNDIuNjkgODQuNjMyTDgyLjM1MyA5LjI1bDEwMC4wNzMgMTA5LjkzNy0xNy43NzkgMTcuOTY4IDEwLjY0NiA4Ni4wMTUuMTA3LS4yMTN2LjIxM2gtLjIxM2wuMjEzLjIxMiA4LjMwNCA4LjA4MSA0MC4zNDggMzkuNDQ1YzEuNzA0IDEuNTk1IDQuNDcyLS4zMTggMy4zLTIuMzM5bC0yNC45MTEtNDkuMDE0IDQzLjQzNi04MC4yNzMgMS4zODMtMS41OTVjLjUzMy0uNjM4IDEuMDY1LTEuMjc2IDEuNDkxLTEuOTE0IDguNTE3LTExLjU4OSA5LjY4OC0yNy4xMTIgMi42NjItMzkuNzY0Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTE4Mi43NDYgMTE4Ljc2MyA4Mi4zNTMgOS4zNTggOTYuNjIgOTUuMDUzbC0yNS41NSAyNC43NzMgMTA0LjAxMSAxMDMuMjQtOS4zNjgtODUuNjk3eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNy41NDcgMGEyLjk2IDIuOTYgMCAwIDAtMi41NiAxLjQ3OUwuNTMyIDkuMTlhMi45NiAyLjk2IDAgMCAwIDAgMi45NTdsNC40NTMgNy43MTNhMi45NiAyLjk2IDAgMCAwIDIuNTYxIDEuNDc3SDEybDguNTk0IDIuNjQ4YS4yODQuMjg0IDAgMCAwIC4zMzYtLjQwMmwtMS45MTYtMy43MjMgNC40NTMtNy43MTNhMi45NiAyLjk2IDAgMCAwIDAtMi45NTdsLTQuNDUzLTcuNzFBMi45NiAyLjk2IDAgMCAwIDE2LjQ1MyAwem0wIC43NjYgMTAuMTg1IDkuOTA0LTEuODk2IDEuODk5LjU3OCA3LjUzM0w2LjI2OCAxMC42N2wyLjM3LTIuMzczeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type QwikLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Qwik, brand colour #AC7EF4. */
export function QwikLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Qwik", style, ...props }: QwikLogoProps) {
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

export default QwikLogo;
