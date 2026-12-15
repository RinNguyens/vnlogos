// Red Hat logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE5NCI+PHBhdGggZmlsbD0iI2UwMCIgZD0iTTE3MC44IDExMS42YzE2LjggMCA0MS4xLTMuNSA0MS4xLTIzLjVxLjEtMi4yLS40LTQuNmwtMTAtNDMuNWMtMi4zLTkuNi00LjQtMTQtMjEuMi0yMi4zQzE2Ny4zIDExIDEzOSAwIDEzMC41IDBjLTcuOSAwLTEwLjEgMTAtMTkuNSAxMC05IDAtMTUuNi03LjQtMjQtNy40LTguMSAwLTEzLjQgNS41LTE3LjQgMTYuOCAwIDAtMTEuMyAzMS45LTEyLjggMzYuNWwtLjMgMi42YzAgMTIuNCA0OC44IDUzIDExNC4zIDUzbTQzLjctMTUuMmMyLjMgMTEgMi4zIDEyLjEgMi4zIDEzLjYgMCAxOC44LTIxLjEgMjkuMy00OSAyOS4zLTYyLjggMC0xMTgtMzYuOS0xMTgtNjEuMkEyNSAyNSAwIDAgMSA1MiA2OEMyOS4zIDY5LjMgMCA3My4zIDAgOTkuMWMwIDQyLjQgMTAwLjMgOTQuNiAxNzkuNyA5NC42IDYxIDAgNzYuMy0yNy42IDc2LjMtNDkuMyAwLTE3LjEtMTQuOC0zNi42LTQxLjUtNDguMSIvPjxwYXRoIGQ9Ik0yMTQuNSA5Ni4zYzIuMyAxMSAyLjMgMTIuMSAyLjMgMTMuNiAwIDE4LjgtMjEuMSAyOS4zLTQ5IDI5LjMtNjIuOCAwLTExOC0zNi45LTExOC02MS4yQTI1IDI1IDAgMCAxIDUyIDY4bDUtMTIuMi0uNCAyLjZjMCAxMi40IDQ4LjggNTMgMTE0LjMgNTMgMTYuOCAwIDQxLjEtMy40IDQxLjEtMjMuNHEuMS0yLjQtLjQtNC42eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE5NCI+PHBhdGggZmlsbD0iI2UwMCIgZD0iTTE3MC44IDExMS42YzE2LjggMCA0MS4xLTMuNSA0MS4xLTIzLjVxLjEtMi4yLS40LTQuNmwtMTAtNDMuNWMtMi4zLTkuNi00LjQtMTQtMjEuMi0yMi4zQzE2Ny4zIDExIDEzOSAwIDEzMC41IDBjLTcuOSAwLTEwLjEgMTAtMTkuNSAxMC05IDAtMTUuNi03LjQtMjQtNy40LTguMSAwLTEzLjQgNS41LTE3LjQgMTYuOCAwIDAtMTEuMyAzMS45LTEyLjggMzYuNWwtLjMgMi42YzAgMTIuNCA0OC44IDUzIDExNC4zIDUzbTQzLjctMTUuMmMyLjMgMTEgMi4zIDEyLjEgMi4zIDEzLjYgMCAxOC44LTIxLjEgMjkuMy00OSAyOS4zLTYyLjggMC0xMTgtMzYuOS0xMTgtNjEuMkEyNSAyNSAwIDAgMSA1MiA2OEMyOS4zIDY5LjMgMCA3My4zIDAgOTkuMWMwIDQyLjQgMTAwLjMgOTQuNiAxNzkuNyA5NC42IDYxIDAgNzYuMy0yNy42IDc2LjMtNDkuMyAwLTE3LjEtMTQuOC0zNi42LTQxLjUtNDguMSIvPjxwYXRoIGQ9Ik0yMTQuNSA5Ni4zYzIuMyAxMSAyLjMgMTIuMSAyLjMgMTMuNiAwIDE4LjgtMjEuMSAyOS4zLTQ5IDI5LjMtNjIuOCAwLTExOC0zNi45LTExOC02MS4yQTI1IDI1IDAgMCAxIDUyIDY4bDUtMTIuMi0uNCAyLjZjMCAxMi40IDQ4LjggNTMgMTE0LjMgNTMgMTYuOCAwIDQxLjEtMy40IDQxLjEtMjMuNHEuMS0yLjQtLjQtNC42eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTYgMTMuMzljMS41OSAwIDMuODctLjMzIDMuODctMi4yYTIgMiAwIDAgMC0uMDQtLjQ0bC0uOTQtNC4wOGMtLjIyLS45LS40LTEuMy0xLjk4LTIuMDktMS4yMy0uNjItMy45LTEuNjYtNC42OC0xLjY2LS43MyAwLS45NS45NS0xLjgyLjk1LS44NCAwLTEuNDctLjctMi4yNi0uNy0uNzUgMC0xLjI1LjUtMS42MyAxLjU3IDAgMC0xLjA2IDIuOTktMS4yIDMuNDJsLS4wMi4yNWMwIDEuMTYgNC41OCA0Ljk3IDEwLjcgNC45N200LjExLTEuNDNjLjIyIDEuMDMuMjIgMS4xNC4yMiAxLjI3IDAgMS43Ny0xLjk5IDIuNzUtNC42IDIuNzUtNS44OSAwLTExLjA2LTMuNDUtMTEuMDYtNS43NGEyIDIgMCAwIDEgLjItLjkyQzIuNzQgOS40IDAgOS43OSAwIDEyLjJjMCAzLjk4IDkuNCA4Ljg3IDE2Ljg1IDguODcgNS43MSAwIDcuMTUtMi41OCA3LjE1LTQuNjIgMC0xLjYtMS4zOS0zLjQzLTMuODktNC41MSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type RedhatLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Red Hat, brand colour #EE0000. */
export function RedhatLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Red Hat", style, ...props }: RedhatLogoProps) {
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

export default RedhatLogo;
