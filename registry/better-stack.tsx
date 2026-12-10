// Better Stack logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibS43OCAxMC43NDgtLjc2NiA2LjYzOGEyLjEgMi4xIDAgMCAwIC42OTYgMS44MTJsMS44OTYgMS42NzJjLjY1LjU3MyAxLjY1OC4wMTUgMS41MTktLjg0bC0xLjUyMS05LjMyNWMtLjE3Mi0xLjA1Ni0xLjcwMi0xLjAyLTEuODI1LjA0M20xMi4zNzMgOC43MTRMOC42MyA2LjQzYy0uNTAyLTEuNDQ3LTIuNjA4LTEuMzg0LTMuMDIuMDlsLTEuMzc2IDQuOTIzYy0uMTU2LjU2LS4yMTYuODgyIDAgMS40MjFoLjUyM2wxLjg5OSA2LjA3Yy4yOTQuNzMyLjkwMiAxLjMgMS42NjEgMS41NTRsMi44MzIuOTQzYzEuMjQxLjQxNCAyLjQyNi0uNzUxIDIuMDA0LTEuOTd6bTEwLjYzLTEuMDMzTDE1Ljc5IDMuNDQzYy0uNjk3LTEuMzA3LTIuNTc4LTEuMjcyLTMuMjI3LjA2bC0xLjk2NiAzLjk1NWMtLjIzNy40ODctLjEyNy42Ni4wNy45NDMuMTU5LjIyNy41MjcuMjQ1LjY3Ni4wMTJhLjM0OC4zNDggMCAwIDEgLjYwNi4wMzhsNS4xMzggMTAuNjg3YTIuNzQgMi43NCAwIDAgMCAyLjE0MiAxLjYwMWwyLjcxOC4zNDhjMS40NjMuMTkyIDIuNTMtMS4zNTQgMS44MzQtMi42NTgiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibS43OCAxMC43NDgtLjc2NiA2LjYzOGEyLjEgMi4xIDAgMCAwIC42OTYgMS44MTJsMS44OTYgMS42NzJjLjY1LjU3MyAxLjY1OC4wMTUgMS41MTktLjg0bC0xLjUyMS05LjMyNWMtLjE3Mi0xLjA1Ni0xLjcwMi0xLjAyLTEuODI1LjA0M20xMi4zNzMgOC43MTRMOC42MyA2LjQzYy0uNTAyLTEuNDQ3LTIuNjA4LTEuMzg0LTMuMDIuMDlsLTEuMzc2IDQuOTIzYy0uMTU2LjU2LS4yMTYuODgyIDAgMS40MjFoLjUyM2wxLjg5OSA2LjA3Yy4yOTQuNzMyLjkwMiAxLjMgMS42NjEgMS41NTRsMi44MzIuOTQzYzEuMjQxLjQxNCAyLjQyNi0uNzUxIDIuMDA0LTEuOTd6bTEwLjYzLTEuMDMzTDE1Ljc5IDMuNDQzYy0uNjk3LTEuMzA3LTIuNTc4LTEuMjcyLTMuMjI3LjA2bC0xLjk2NiAzLjk1NWMtLjIzNy40ODctLjEyNy42Ni4wNy45NDMuMTU5LjIyNy41MjcuMjQ1LjY3Ni4wMTJhLjM0OC4zNDggMCAwIDEgLjYwNi4wMzhsNS4xMzggMTAuNjg3YTIuNzQgMi43NCAwIDAgMCAyLjE0MiAxLjYwMWwyLjcxOC4zNDhjMS40NjMuMTkyIDIuNTMtMS4zNTQgMS44MzQtMi42NTgiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtLjc4IDEwLjc0OC0uNzY2IDYuNjM4YTIuMSAyLjEgMCAwIDAgLjY5NiAxLjgxMmwxLjg5NiAxLjY3MmMuNjUuNTczIDEuNjU4LjAxNSAxLjUxOS0uODRsLTEuNTIxLTkuMzI1Yy0uMTcyLTEuMDU2LTEuNzAyLTEuMDItMS44MjUuMDQzbTEyLjM3MyA4LjcxNEw4LjYzIDYuNDNjLS41MDItMS40NDctMi42MDgtMS4zODQtMy4wMi4wOWwtMS4zNzYgNC45MjNjLS4xNTYuNTYtLjIxNi44ODIgMCAxLjQyMWguNTIzbDEuODk5IDYuMDdjLjI5NC43MzIuOTAyIDEuMyAxLjY2MSAxLjU1NGwyLjgzMi45NDNjMS4yNDEuNDE0IDIuNDI2LS43NTEgMi4wMDQtMS45N3ptMTAuNjMtMS4wMzNMMTUuNzkgMy40NDNjLS42OTctMS4zMDctMi41NzgtMS4yNzItMy4yMjcuMDZsLTEuOTY2IDMuOTU1Yy0uMjM3LjQ4Ny0uMTI3LjY2LjA3Ljk0My4xNTkuMjI3LjUyNy4yNDUuNjc2LjAxMmEuMzQ4LjM0OCAwIDAgMSAuNjA2LjAzOGw1LjEzOCAxMC42ODdhMi43NCAyLjc0IDAgMCAwIDIuMTQyIDEuNjAxbDIuNzE4LjM0OGMxLjQ2My4xOTIgMi41My0xLjM1NCAxLjgzNC0yLjY1OCIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type BetterStackLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Better Stack, brand colour #000000. */
export function BetterStackLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Better Stack", style, ...props }: BetterStackLogoProps) {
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

export default BetterStackLogo;
