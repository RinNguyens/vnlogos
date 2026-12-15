// Rocket.Chat logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIzMCI+PHBhdGggZmlsbD0iI2Y1NDU1YyIgZD0iTTQuMjggNS4xQzE3LjU2LjMzIDQzLjg2LTUuMjMgNzMuNjkgOS42OWExMDcgMTA3IDAgMCAxIDIyLjEzIDE2LjM3QTE4MSAxODEgMCAwIDEgMTI4IDIzLjIxYzMyLjc1IDAgNjMuOCA4LjU4IDg3LjQ0IDI0LjE2IDEyLjI0IDguMDggMjEuOTcgMTcuNjYgMjguOSAyOC40NyA3LjczIDEyLjA2IDExLjY2IDI1LjAyIDExLjY1IDM4LjkyIDAgMTMuNTItMy45MiAyNi41LTExLjY1IDM4LjU0LTYuOTQgMTAuODMtMTYuNjcgMjAuNC0yOC45IDI4LjQ3LTIzLjYzIDE1LjU4LTU0LjY5IDI0LjE1LTg3LjQ1IDI0LjE1LTEwLjk0IDAtMjEuNzMtLjk1LTMyLjItMi44NGExMDcgMTA3IDAgMCAxLTIyLjEyIDE2LjM3Yy0yOS44NCAxNC45Mi01Ni4xMyA5LjM2LTY5LjQxIDQuNTdhNi40IDYuNCAwIDAgMS0yLjQ5LTEwLjQ1YzkuMzctOS43IDI0Ljg3LTI4Ljg4IDIxLjA2LTQ2LjMxQzguMDQgMTUyLjA5IDAgMTMzLjggMCAxMTQuMzljMC0xOS4wNSA4LjAzLTM3LjM0IDIyLjg1LTUyLjUyIDMuODEtMTcuNDQtMTEuNjktMzYuNi0yMS4wNS00Ni4zQTYuNCA2LjQgMCAwIDEgNC4yOCA1LjFtMTIyLjQgNDMuNjNDNjkuMiA0OC43NCAyMi42IDc4Ljg5IDIyLjYgMTE2LjA4YzAgMTYuMiA4Ljg1IDMxLjA3IDIzLjU5IDQyLjdxNi4yMyAxOS44Ni03LjMgNDQuNzhsLTEuMjcgMi40YTY1IDY1IDAgMCAwIDIzLjQ4LTYuNjYgODIgODIgMCAwIDAgMTYuNi0xMi4zNWw4Ljk5LTguNjdhMTU0IDE1NCAwIDAgMCAzOS45NyA1LjE0YzU3LjQ3IDAgMTA0LjA2LTMwLjE0IDEwNC4wNy02Ny4zNHMtNDYuNi02Ny4zNC0xMDQuMDctNjcuMzRNNzYuODggMTAwLjZjOC40NyAwIDE1LjM0IDYuODQgMTUuMzQgMTUuMjdzLTYuODcgMTUuMjYtMTUuMzQgMTUuMjYtMTUuMzMtNi44My0xNS4zMy0xNS4yNiA2Ljg2LTE1LjI3IDE1LjMzLTE1LjI3bTQ5LjM3IDBjOC40NyAwIDE1LjM0IDYuODQgMTUuMzQgMTUuMjdzLTYuODcgMTUuMjYtMTUuMzQgMTUuMjYtMTUuMzMtNi44My0xNS4zMy0xNS4yNiA2Ljg2LTE1LjI3IDE1LjMzLTE1LjI3bTQ5LjM3IDBjOC40NiAwIDE1LjM0IDYuODQgMTUuMzQgMTUuMjdzLTYuODcgMTUuMjYtMTUuMzQgMTUuMjYtMTUuMzMtNi44My0xNS4zMy0xNS4yNiA2Ljg2LTE1LjI3IDE1LjMzLTE1LjI3Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjIuOSA4LjM4YTkgOSAwIDAgMC0yLjctMi42NkExNSAxNSAwIDAgMCAxMiAzLjQ2cS0xLjU1IDAtMy4wMi4yN0ExMCAxMCAwIDAgMCA2LjkxIDIuMiA4LjIgOC4yIDAgMCAwIC40IDEuNzdhLjYuNiAwIDAgMC0uMjMuOThjLjg4LjkgMi4zMyAyLjcgMS45NyA0LjMyQTcgNyAwIDAgMCAwIDExLjk4YzAgMS44Mi43NSAzLjUzIDIuMTQgNC45NC4zNiAxLjYzLTEuMSAzLjQyLTEuOTcgNC4zM2EuNi42IDAgMCAwIC4yMy45OGMxLjI0LjQ1IDMuNzEuOTcgNi41LS40M2ExMCAxMCAwIDAgMCAyLjA4LTEuNTMgMTcgMTcgMCAwIDAgMy4wMi4yN2MzLjA3IDAgNS45OC0uOCA4LjItMi4yNmE5IDkgMCAwIDAgMi43LTIuNjYgNi42IDYuNiAwIDAgMCAwLTcuMjRNMTEuODkgMTguNDRxLTIuMDEgMC0zLjc1LS40OGwtLjg1LjhhOCA4IDAgMCAxLTEuNTUgMS4xNiA2IDYgMCAwIDEtMi4yLjYybC4xMi0uMjJxMS4yNi0yLjMzLjY4LTQuMTljLTEuMzgtMS4wOC0yLjIxLTIuNDctMi4yMS0zLjk5IDAtMy40NyA0LjM3LTYuMyA5Ljc1LTYuM3M5Ljc2IDIuODMgOS43NiA2LjNjMCAzLjQ4LTQuMzcgNi4zLTkuNzYgNi4zbS0zLjIyLTYuMzJjMCAuNzktLjY1IDEuNDMtMS40NCAxLjQzYTEuNDMgMS40MyAwIDAgMS0xLjQ0LTEuNDNjMC0uNzkuNjQtMS40MiAxLjQ0LTEuNDJzMS40NC42MyAxLjQ0IDEuNDJtNC42MiAwYzAgLjc5LS42NCAxLjQzLTEuNDQgMS40M2ExLjQzIDEuNDMgMCAwIDEtMS40My0xLjQzIDEuNDMgMS40MyAwIDAgMSAyLjg4IDBtNC42MiAwYzAgLjc5LS42NCAxLjQzLTEuNDQgMS40M2ExLjQzIDEuNDMgMCAwIDEtMS40My0xLjQzIDEuNDMgMS40MyAwIDAgMSAyLjg4IDB6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type RocketChatLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Rocket.Chat, brand colour #F5455C. */
export function RocketChatLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Rocket.Chat", style, ...props }: RocketChatLogoProps) {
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

export default RocketChatLogo;
