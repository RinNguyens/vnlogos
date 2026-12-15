// Better Stack logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibS43OCAxMC43NS0uNzcgNi42NGEyLjEgMi4xIDAgMCAwIC43IDEuOGwxLjkgMS42OGEuOTIuOTIgMCAwIDAgMS41Mi0uODRMMi42IDEwLjcxQzIuNDMgOS42NS45IDkuNjkuNzggMTAuNzVtMTIuMzcgOC43MUw4LjYzIDYuNDNjLS41LTEuNDUtMi42LTEuMzgtMy4wMi4wOWwtMS4zOCA0LjkyYy0uMTUuNTYtLjIxLjg5IDAgMS40MmguNTNsMS45IDYuMDdjLjI5Ljc0LjkgMS4zIDEuNjYgMS41NmwyLjgzLjk0YzEuMjQuNDEgMi40My0uNzUgMi0xLjk3bTEwLjYzLTEuMDNMMTUuOCAzLjQ0YTEuODEgMS44MSAwIDAgMC0zLjIzLjA2TDEwLjYgNy40NmMtLjI0LjQ5LS4xMy42Ni4wNy45NC4xNi4yMy41Mi4yNS42Ny4wMWEuMzUuMzUgMCAwIDEgLjYuMDRsNS4xNSAxMC42OWEyLjcgMi43IDAgMCAwIDIuMTQgMS42bDIuNzIuMzVhMS44MiAxLjgyIDAgMCAwIDEuODMtMi42NiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibS43OCAxMC43NS0uNzcgNi42NGEyLjEgMi4xIDAgMCAwIC43IDEuOGwxLjkgMS42OGEuOTIuOTIgMCAwIDAgMS41Mi0uODRMMi42IDEwLjcxQzIuNDMgOS42NS45IDkuNjkuNzggMTAuNzVtMTIuMzcgOC43MUw4LjYzIDYuNDNjLS41LTEuNDUtMi42LTEuMzgtMy4wMi4wOWwtMS4zOCA0LjkyYy0uMTUuNTYtLjIxLjg5IDAgMS40MmguNTNsMS45IDYuMDdjLjI5Ljc0LjkgMS4zIDEuNjYgMS41NmwyLjgzLjk0YzEuMjQuNDEgMi40My0uNzUgMi0xLjk3bTEwLjYzLTEuMDNMMTUuOCAzLjQ0YTEuODEgMS44MSAwIDAgMC0zLjIzLjA2TDEwLjYgNy40NmMtLjI0LjQ5LS4xMy42Ni4wNy45NC4xNi4yMy41Mi4yNS42Ny4wMWEuMzUuMzUgMCAwIDEgLjYuMDRsNS4xNSAxMC42OWEyLjcgMi43IDAgMCAwIDIuMTQgMS42bDIuNzIuMzVhMS44MiAxLjgyIDAgMCAwIDEuODMtMi42NiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtLjc4IDEwLjc1LS43NyA2LjY0YTIuMSAyLjEgMCAwIDAgLjcgMS44bDEuOSAxLjY4YS45Mi45MiAwIDAgMCAxLjUyLS44NEwyLjYgMTAuNzFDMi40MyA5LjY1LjkgOS42OS43OCAxMC43NW0xMi4zNyA4LjcxTDguNjMgNi40M2MtLjUtMS40NS0yLjYtMS4zOC0zLjAyLjA5bC0xLjM4IDQuOTJjLS4xNS41Ni0uMjEuODkgMCAxLjQyaC41M2wxLjkgNi4wN2MuMjkuNzQuOSAxLjMgMS42NiAxLjU2bDIuODMuOTRjMS4yNC40MSAyLjQzLS43NSAyLTEuOTdtMTAuNjMtMS4wM0wxNS44IDMuNDRhMS44MSAxLjgxIDAgMCAwLTMuMjMuMDZMMTAuNiA3LjQ2Yy0uMjQuNDktLjEzLjY2LjA3Ljk0LjE2LjIzLjUyLjI1LjY3LjAxYS4zNS4zNSAwIDAgMSAuNi4wNGw1LjE1IDEwLjY5YTIuNyAyLjcgMCAwIDAgMi4xNCAxLjZsMi43Mi4zNWExLjgyIDEuODIgMCAwIDAgMS44My0yLjY2Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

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
