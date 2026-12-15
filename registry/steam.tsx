// Steam logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1OSI+PHBhdGggZmlsbD0iIzFhMTkxOCIgZD0iTTEyNy44IDBBMTI4LjcgMTI4LjcgMCAwIDAgMCAxMTlsNjguNyAyOC43YTM2IDM2IDAgMCAxIDIwLjUtNi40aDJsMzAuNS00NC42Vjk2YTQ4LjYgNDguNiAwIDAgMSA0OC40LTQ4LjhjMjYuNyAwIDQ4LjMgMjIgNDguMyA0OC44cy0yMS42IDQ4LjgtNDguMyA0OC44SDE2OWwtNDMuNiAzMS40djEuN2EzNi41IDM2LjUgMCAwIDEtMzYuMyAzNi43IDM2LjQgMzYuNCAwIDAgMS0zNS41LTI5LjRMNC40IDE2NC43YTEyOC40IDEyOC40IDAgMCAwIDEyMy40IDk0YzcwLjggMCAxMjguMi01Ny45IDEyOC4yLTEyOS4zUzE5OC42IDAgMTI3LjggME04MC40IDE5Ni4zbC0xNS44LTYuNWEyNy4yIDI3LjIgMCAwIDAgNDkuNi0xLjQgMjggMjggMCAwIDAgMC0yMSAyNyAyNyAwIDAgMC0zNC43LTE1LjJsMTYuMyA2LjhhMjAuMyAyMC4zIDAgMCAxIDEwLjggMjYuNCAyMCAyMCAwIDAgMS0yNi4yIDExTTIwMi40IDk2YzAtMTcuOS0xNC41LTMyLjUtMzIuMy0zMi41UzEzNy45IDc4LjEgMTM3LjkgOTZzMTQuNCAzMi42IDMyLjIgMzIuNkEzMi40IDMyLjQgMCAwIDAgMjAyLjMgOTZNMTQ2IDk2YTI0LjMgMjQuMyAwIDAgMSAyNC4yLTI0LjRjMTMuNCAwIDI0LjIgMTAuOSAyNC4yIDI0LjRzLTEwLjggMjQuNC0yNC4yIDI0LjRTMTQ2IDEwOS40IDE0NiA5NiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1OSI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTEyNy43OCAwQzYwLjQyIDAgNS4yNCA1Mi40MSAwIDExOS4wMWw2OC43MiAyOC42OGEzNiAzNiAwIDAgMSAyMC40My02LjM3cTEuMDIgMCAyLjAyLjA2bDMwLjU3LTQ0Ljcxdi0uNjNjMC0yNi45IDIxLjY5LTQ4LjggNDguMzUtNDguOHM0OC4zNSAyMS45IDQ4LjM1IDQ4LjgtMjEuNjkgNDguOC00OC4zNSA0OC44bC0xLjEtLjAxLTQzLjYgMzEuMzdxLjA2Ljg4LjA1IDEuNzRjMCAyMC4yLTE2LjI4IDM2LjY0LTM2LjI5IDM2LjY0LTE3LjU3IDAtMzIuMjYtMTIuNjYtMzUuNTgtMjkuNDJMNC40IDE2NC42NmMxNS4yMiA1NC4zIDY0LjY3IDk0LjEzIDEyMy4zNyA5NC4xMyA3MC44MiAwIDEyOC4yMi01Ny45NCAxMjguMjItMTI5LjRTMTk4LjYgMCAxMjcuNzggME04MC4zNSAxOTYuMzNsLTE1Ljc1LTYuNTdhMjcuMiAyNy4yIDAgMCAwIDE0LjA0IDEzLjQ3IDI3LjE3IDI3LjE3IDAgMCAwIDM1LjYtMTQuOCAyNy42IDI3LjYgMCAwIDAgLjA1LTIxLjAzIDI3LjIgMjcuMiAwIDAgMC0xNC43LTE0LjkgMjcgMjcgMCAwIDAtMjAuMDktLjMxbDE2LjI4IDYuNzlhMjAuMyAyMC4zIDAgMCAxIDEwLjggMjYuNDYgMjAgMjAgMCAwIDEtMjYuMjMgMTAuOW0xMjEuOTYtMTAwLjNjMC0xNy45Mi0xNC40Ni0zMi41Mi0zMi4yMi0zMi41Mi0xNy43NyAwLTMyLjIyIDE0LjYtMzIuMjIgMzIuNTJzMTQuNDUgMzIuNTEgMzIuMjIgMzIuNTEgMzIuMjItMTQuNTggMzIuMjItMzIuNW0tNTYuMzctLjA2YTI0LjMgMjQuMyAwIDAgMSAyNC4yLTI0LjQyYzEzLjM3IDAgMjQuMiAxMC45MyAyNC4yIDI0LjQycy0xMC44MyAyNC40Mi0yNC4yIDI0LjQyYTI0LjMgMjQuMyAwIDAgMS0yNC4yLTI0LjQyIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuOTc5IDBDNS42NzggMCAuNTExIDQuODYuMDIyIDExLjAzN2w2LjQzMiAyLjY1OGEzLjQgMy40IDAgMCAxIDEuOTEyLS41OXEuMDk0LjAwMS4xODguMDA2bDIuODYxLTQuMTQyVjguOTFhNC41MyA0LjUzIDAgMCAxIDQuNTI0LTQuNTI0YzIuNDk0IDAgNC41MjQgMi4wMzEgNC41MjQgNC41MjdzLTIuMDMgNC41MjUtNC41MjQgNC41MjVoLS4xMDVsLTQuMDc2IDIuOTExLjAwNC4xNTlhMy4zOSAzLjM5IDAgMCAxLTMuMzkgMy4zOTYgMy40MSAzLjQxIDAgMCAxLTMuMzMxLTIuNzI3TC40MzYgMTUuMjdDMS44NjIgMjAuMzA3IDYuNDg2IDI0IDExLjk3OSAyNGM2LjYyNyAwIDExLjk5OS01LjM3MyAxMS45OTktMTJTMTguNjA1IDAgMTEuOTc5IDBNNy41NCAxOC4yMWwtMS40NzMtLjYxYy4yNjIuNTQzLjcxNC45OTkgMS4zMTQgMS4yNWEyLjU1MSAyLjU1MSAwIDAgMCAzLjMzNy0zLjMyNCAyLjU0NyAyLjU0NyAwIDAgMC0zLjI1NS0xLjQxM2wxLjUyMy42M2ExLjg3OCAxLjg3OCAwIDAgMS0xLjQ0NSAzLjQ2N3ptMTEuNDE1LTkuMzAzYTMuMDIgMy4wMiAwIDAgMC0zLjAxNS0zLjAxNSAzLjAxNSAzLjAxNSAwIDEgMCAzLjAxNSAzLjAxNW0tNS4yNzMtLjAwNWEyLjI2NCAyLjI2NCAwIDEgMSA0LjUzMSAwIDIuMjY3IDIuMjY3IDAgMCAxLTIuMjY2IDIuMjY1IDIuMjY0IDIuMjY0IDAgMCAxLTIuMjY1LTIuMjY1Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type SteamLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Steam, brand colour #000000. */
export function SteamLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Steam", style, ...props }: SteamLogoProps) {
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

export default SteamLogo;
