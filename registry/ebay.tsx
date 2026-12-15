// eBay logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNlNTMyMzgiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTYuMDU2IDEyLjEzMnYtNC45MmgxLjJ2My4wMjZjLjU5LS43MDMgMS40MDItLjkwNiAyLjIwMi0uOTA2IDEuMzQgMCAyLjgyOC45MDQgMi44MjggMi44NTUgMCAuMjMzLS4wMTUuNDU3LS4wNi42NjguMjQtLjk1MyAxLjI3NC0xLjMwNSAyLjg5Ni0xLjM0NC41MS0uMDE4IDEuMDk1LS4wMTggMS41Ni0uMDE4di0uMTM1YzAtLjg4NS0uNTU2LTEuMjQ0LTEuNTMtMS4yNDQtLjcyIDAtMS4yNDUuMy0xLjMwNS44MWgtMS4yNzVjLjEzNi0xLjI5IDEuNS0xLjYyIDIuNjg2LTEuNjIgMS4wNjQgMCAxLjk5NS4yNyAyLjQxNSAxLjAybC0uNDM2LS44NGgxLjQxbDIuMDU1IDQuMTI1IDIuMDU1LTQuMTI2SDI0bC0zLjcyIDcuMzA1aC0xLjM0NmwxLjA3LTIuMDQtMi4zMy00LjM4Yy4xMy4yNTUuMi41NTUuMi45M3YyLjQ2YzAgLjM0Ni4wMS42OS4wNCAxLjAwNUgxNi44YTcgNyAwIDAgMS0uMDQ2LS43NjVjLS42MDMuNzM0LTEuMzIuOTYtMi4zMi45Ni0xLjQ4IDAtMi4yNzItLjc4LTIuMjcyLTEuNjk1cS4wMDItLjIyNC4wMzctLjQwNWMtLjMgMS4yNDYtMS4zNiAyLjA4Ni0yLjc2NyAyLjA4Ni0uODcgMC0xLjY5NC0uMzE1LTIuMi0uOTMgMCAuMjQtLjAxNS40OTQtLjA0LjczNGgtMS4xOGMuMDItLjM5LjA0LS44NTUuMDQtMS4yNDV2LTEuMDVoLTQuODNjLjA2NSAxLjA5NS44MTggMS43NCAxLjg1MyAxLjc0LjcxOCAwIDEuMzU1LS4zIDEuNTY4LS45M2gxLjI0Yy0uMjQgMS4yOS0xLjYxIDEuNzI1LTIuNzkgMS43MjVDLjk1IDE1LjAwOSAwIDEzLjgyMiAwIDEyLjIzMmMwLTEuNzU0Ljk4Mi0yLjkxIDMuMTE2LTIuOTEgMS42ODggMCAyLjkzLjg4NiAyLjk0IDIuODA2di4wMDV6bTkuMTM3LjE4M2MtMS4wOTUuMDM0LTEuNzcuMjMzLTEuNzcuOTUgMCAuNDY1LjM2Ljk3IDEuMzA1Ljk3IDEuMjYgMCAxLjkzNS0uNjkgMS45MzUtMS44MTR2LS4xM2MtLjQ1IDAtLjk5LjAwNi0xLjQ4NC4wMjJoLjAxMnptLTYuMDYgMS44NzVjMS4xMSAwIDEuODc2LS44MDYgMS44NzYtMi4wMnMtLjc2OC0yLjAyLTEuODkzLTIuMDJjLTEuMTEgMC0xLjg5LjgwNi0xLjg5IDIuMDJzLjc2NSAyLjAyIDEuODc1IDIuMDJoLjAzem0tNC4zNS0yLjUxNGMtLjA0NC0xLjEyNS0uODU0LTEuNTQ2LTEuNzI1LTEuNTQ2LS45NDQgMC0xLjY5NC40NzQtMS44MTUgMS41NDZ6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNi4wNiAxMi4xM1Y3LjIxaDEuMnYzLjAzYy41OS0uNyAxLjQtLjkgMi4yLS45IDEuMzQgMCAyLjgzLjkgMi44MyAyLjg1cTAgLjM0LS4wNi42NmMuMjQtLjk1IDEuMjctMS4zIDIuOS0xLjM0LjUtLjAyIDEuMDktLjAyIDEuNTUtLjAydi0uMTNjMC0uODktLjU1LTEuMjUtMS41My0xLjI1LS43MiAwLTEuMjQuMy0xLjMuODFoLTEuMjhjLjE0LTEuMjkgMS41LTEuNjIgMi42OS0xLjYyIDEuMDYgMCAyIC4yNyAyLjQxIDEuMDJsLS40My0uODRoMS40bDIuMDYgNC4xMyAyLjA2LTQuMTNIMjRsLTMuNzIgNy4zaC0xLjM1TDIwIDE0Ljc2bC0yLjMzLTQuMzhhMiAyIDAgMCAxIC4yLjkzdjIuNDZxMCAuNTIuMDQgMUgxNi44YTcgNyAwIDAgMS0uMDUtLjc2Yy0uNi43My0xLjMyLjk2LTIuMzIuOTYtMS40OCAwLTIuMjctLjc4LTIuMjctMS43cTAtLjIyLjA0LS40YTIuNyAyLjcgMCAwIDEtMi43NyAyLjA4IDIuOCAyLjggMCAwIDEtMi4yLS45M3EwIC4zNy0uMDQuNzRINi4wMWMuMDItLjQuMDQtLjg2LjA0LTEuMjV2LTEuMDVIMS4yMmMuMDcgMS4xLjgyIDEuNzQgMS44NiAxLjc0LjcxIDAgMS4zNS0uMyAxLjU2LS45M2gxLjI0QzUuNjQgMTQuNTYgNC4yOCAxNSAzLjEgMTUgLjk1IDE1IDAgMTMuODIgMCAxMi4yM2MwLTEuNzUuOTgtMi45IDMuMTItMi45IDEuNjggMCAyLjkzLjg4IDIuOTQgMi44bTkuMTMuMThjLTEuMS4wNC0xLjc3LjI0LTEuNzcuOTUgMCAuNDcuMzYuOTcgMS4zLjk3IDEuMjcgMCAxLjk0LS42OSAxLjk0LTEuOHYtLjE0Yy0uNDUgMC0uOTkgMC0xLjQ4LjAyek05LjEzIDE0LjJjMS4xMSAwIDEuODgtLjggMS44OC0yLjAycy0uNzctMi4wMi0xLjktMi4wMmMtMS4xIDAtMS44OC44LTEuODggMi4wMnMuNzYgMi4wMiAxLjg3IDIuMDJ6bS00LjM1LTIuNTFjLS4wNC0xLjEzLS44NS0xLjU1LTEuNzItMS41NS0uOTUgMC0xLjcuNDctMS44MiAxLjU1eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type EbayLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** eBay, brand colour #E53238. */
export function EbayLogo({ size = 48, variant = "icon", color = "currentColor", alt = "eBay", style, ...props }: EbayLogoProps) {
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

export default EbayLogo;
