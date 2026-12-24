// µTorrent logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2aWV3Qm94PSItMjAuMyAtMjAgMTA0MC41IDEwMzYiPjx0aXRsZT7CtVRvcnJlbnQ8L3RpdGxlPjxkZWZzPjxwYXRoIGlkPSJ1dG9ycmVudC1hIiBkPSJNMCAuNmgxMDAwdjk3NS4ySDB6Ii8+PC9kZWZzPjxnIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+PHBhdGggZmlsbD0iIzc2YjgzZiIgZD0iTTU2OSA5OTUuNmE1MDEgNTAxIDAgMCAwIDQwMC0zMjRxLTcuMiAyLjgtMTcuOSA2Yy04My40IDI0LjYtMTQxLjktMTkuMy0xNTMuNy0yNi45cy0yNC40LTIwLTI2LjgtMTkuM2MtNy42IDQ3LTUwLjggMTEyLjUtMTQ5LjIgMTQyLjItNTQgMTYuMy0xMTIgMTYuNy0xNTMuNC02LjVsMTMuNyAzNC4yQTIzMzUgMjMzNSAwIDAgMCA1NjkgOTk1LjYiLz48bWFzayBpZD0idXRvcnJlbnQtYiIgZmlsbD0iI2ZmZiI+PHVzZSB4bGluazpocmVmPSIjdXRvcnJlbnQtYSIvPjwvbWFzaz48cGF0aCBmaWxsPSIjNzZiODNmIiBkPSJNMTEzLjUgMjk2LjIgMjYxIDI2OC43YzEzLjQtMi40IDI4LjMgNS4yIDMzIDE3bDEwMS40IDI1M0M0MDkuMiA1NjUgNDEyIDU3MC44IDQyMSA1ODJjMCAwIDcwIDEwMCAxNzYuNyA3NS41IDcxLjktMTYuNCAxMDUuNS03MC40IDEwNy44LTEwOC45IDIuMy0xMi4zLTEuNC0yNy44LTcuOC00Mi4zTDU3Ni4zIDIzMS45Yy00LjgtMTEgMS0yMiAxMi44LTI0LjJsMTIzLTIzYzExLjMtMiAyNC41IDUgMjkuNCAxNS44bDEzNC41IDI4OGEyNzAgMjcwIDAgMCAwIDI0LjUgNDAuMnMyOCA0MC4xIDcyLjggMzIuNWMxMSAwIDIzLjctNiAyMy43LTZxMy0yNi44IDMtNTQuNmE1MDAgNTAwIDAgMSAwLTY1Ni4yIDQ3NS4yIDEwMzAgMTAzMCAwIDAgMS0zOC4zLTg4LjRsLTIwOS44LTU2NGMtNC42LTEyLjMgMy41LTI0LjUgMTcuOC0yNy4yIiBtYXNrPSJ1cmwoI3V0b3JyZW50LWIpIi8+PC9nPjwvc3ZnPgo=";

export type UtorrentLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** µTorrent, brand colour #76B83F. */
export function UtorrentLogo({ size = 48, alt = "µTorrent", style, ...props }: UtorrentLogoProps) {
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

export default UtorrentLogo;
