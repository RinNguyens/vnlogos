// eBay logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNlNTMyMzgiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTYuMDU2IDEyLjEzMnYtNC45MmgxLjJ2My4wMjZjLjU5LS43MDMgMS40MDItLjkwNiAyLjIwMi0uOTA2IDEuMzQgMCAyLjgyOC45MDQgMi44MjggMi44NTUgMCAuMjMzLS4wMTUuNDU3LS4wNi42NjguMjQtLjk1MyAxLjI3NC0xLjMwNSAyLjg5Ni0xLjM0NC41MS0uMDE4IDEuMDk1LS4wMTggMS41Ni0uMDE4di0uMTM1YzAtLjg4NS0uNTU2LTEuMjQ0LTEuNTMtMS4yNDQtLjcyIDAtMS4yNDUuMy0xLjMwNS44MWgtMS4yNzVjLjEzNi0xLjI5IDEuNS0xLjYyIDIuNjg2LTEuNjIgMS4wNjQgMCAxLjk5NS4yNyAyLjQxNSAxLjAybC0uNDM2LS44NGgxLjQxbDIuMDU1IDQuMTI1IDIuMDU1LTQuMTI2SDI0bC0zLjcyIDcuMzA1aC0xLjM0NmwxLjA3LTIuMDQtMi4zMy00LjM4Yy4xMy4yNTUuMi41NTUuMi45M3YyLjQ2YzAgLjM0Ni4wMS42OS4wNCAxLjAwNUgxNi44YTcgNyAwIDAgMS0uMDQ2LS43NjVjLS42MDMuNzM0LTEuMzIuOTYtMi4zMi45Ni0xLjQ4IDAtMi4yNzItLjc4LTIuMjcyLTEuNjk1cS4wMDItLjIyNC4wMzctLjQwNWMtLjMgMS4yNDYtMS4zNiAyLjA4Ni0yLjc2NyAyLjA4Ni0uODcgMC0xLjY5NC0uMzE1LTIuMi0uOTMgMCAuMjQtLjAxNS40OTQtLjA0LjczNGgtMS4xOGMuMDItLjM5LjA0LS44NTUuMDQtMS4yNDV2LTEuMDVoLTQuODNjLjA2NSAxLjA5NS44MTggMS43NCAxLjg1MyAxLjc0LjcxOCAwIDEuMzU1LS4zIDEuNTY4LS45M2gxLjI0Yy0uMjQgMS4yOS0xLjYxIDEuNzI1LTIuNzkgMS43MjVDLjk1IDE1LjAwOSAwIDEzLjgyMiAwIDEyLjIzMmMwLTEuNzU0Ljk4Mi0yLjkxIDMuMTE2LTIuOTEgMS42ODggMCAyLjkzLjg4NiAyLjk0IDIuODA2di4wMDV6bTkuMTM3LjE4M2MtMS4wOTUuMDM0LTEuNzcuMjMzLTEuNzcuOTUgMCAuNDY1LjM2Ljk3IDEuMzA1Ljk3IDEuMjYgMCAxLjkzNS0uNjkgMS45MzUtMS44MTR2LS4xM2MtLjQ1IDAtLjk5LjAwNi0xLjQ4NC4wMjJoLjAxMnptLTYuMDYgMS44NzVjMS4xMSAwIDEuODc2LS44MDYgMS44NzYtMi4wMnMtLjc2OC0yLjAyLTEuODkzLTIuMDJjLTEuMTEgMC0xLjg5LjgwNi0xLjg5IDIuMDJzLjc2NSAyLjAyIDEuODc1IDIuMDJoLjAzem0tNC4zNS0yLjUxNGMtLjA0NC0xLjEyNS0uODU0LTEuNTQ2LTEuNzI1LTEuNTQ2LS45NDQgMC0xLjY5NC40NzQtMS44MTUgMS41NDZ6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNi4wNTYgMTIuMTMydi00LjkyaDEuMnYzLjAyNmMuNTktLjcwMyAxLjQwMi0uOTA2IDIuMjAyLS45MDYgMS4zNCAwIDIuODI4LjkwNCAyLjgyOCAyLjg1NSAwIC4yMzMtLjAxNS40NTctLjA2LjY2OC4yNC0uOTUzIDEuMjc0LTEuMzA1IDIuODk2LTEuMzQ0LjUxLS4wMTggMS4wOTUtLjAxOCAxLjU2LS4wMTh2LS4xMzVjMC0uODg1LS41NTYtMS4yNDQtMS41My0xLjI0NC0uNzIgMC0xLjI0NS4zLTEuMzA1LjgxaC0xLjI3NWMuMTM2LTEuMjkgMS41LTEuNjIgMi42ODYtMS42MiAxLjA2NCAwIDEuOTk1LjI3IDIuNDE1IDEuMDJsLS40MzYtLjg0aDEuNDFsMi4wNTUgNC4xMjUgMi4wNTUtNC4xMjZIMjRsLTMuNzIgNy4zMDVoLTEuMzQ2bDEuMDctMi4wNC0yLjMzLTQuMzhjLjEzLjI1NS4yLjU1NS4yLjkzdjIuNDZjMCAuMzQ2LjAxLjY5LjA0IDEuMDA1SDE2LjhhNyA3IDAgMCAxLS4wNDYtLjc2NWMtLjYwMy43MzQtMS4zMi45Ni0yLjMyLjk2LTEuNDggMC0yLjI3Mi0uNzgtMi4yNzItMS42OTVxLjAwMi0uMjI0LjAzNy0uNDA1Yy0uMyAxLjI0Ni0xLjM2IDIuMDg2LTIuNzY3IDIuMDg2LS44NyAwLTEuNjk0LS4zMTUtMi4yLS45MyAwIC4yNC0uMDE1LjQ5NC0uMDQuNzM0aC0xLjE4Yy4wMi0uMzkuMDQtLjg1NS4wNC0xLjI0NXYtMS4wNWgtNC44M2MuMDY1IDEuMDk1LjgxOCAxLjc0IDEuODUzIDEuNzQuNzE4IDAgMS4zNTUtLjMgMS41NjgtLjkzaDEuMjRjLS4yNCAxLjI5LTEuNjEgMS43MjUtMi43OSAxLjcyNUMuOTUgMTUuMDA5IDAgMTMuODIyIDAgMTIuMjMyYzAtMS43NTQuOTgyLTIuOTEgMy4xMTYtMi45MSAxLjY4OCAwIDIuOTMuODg2IDIuOTQgMi44MDZ2LjAwNXptOS4xMzcuMTgzYy0xLjA5NS4wMzQtMS43Ny4yMzMtMS43Ny45NSAwIC40NjUuMzYuOTcgMS4zMDUuOTcgMS4yNiAwIDEuOTM1LS42OSAxLjkzNS0xLjgxNHYtLjEzYy0uNDUgMC0uOTkuMDA2LTEuNDg0LjAyMmguMDEyem0tNi4wNiAxLjg3NWMxLjExIDAgMS44NzYtLjgwNiAxLjg3Ni0yLjAycy0uNzY4LTIuMDItMS44OTMtMi4wMmMtMS4xMSAwLTEuODkuODA2LTEuODkgMi4wMnMuNzY1IDIuMDIgMS44NzUgMi4wMmguMDN6bS00LjM1LTIuNTE0Yy0uMDQ0LTEuMTI1LS44NTQtMS41NDYtMS43MjUtMS41NDYtLjk0NCAwLTEuNjk0LjQ3NC0xLjgxNSAxLjU0NnoiLz48L3N2Zz4K\") center / contain no-repeat";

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
