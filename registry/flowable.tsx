// Flowable logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCAxMTkgMTE5Ij48cGF0aCBmaWxsPSIjZTg0YzNkIiBkPSJtMTIuMjY2IDExOSAyNC4wMi0yNC4wMjVoMy43ODVjNi4zMTYgMCAxMS40MzUtNS4xMiAxMS40MzUtMTEuNDM1di0zLjc4OGwzMC44OTEtMzAuODk4Vjg2LjRhOC41OCA4LjU4IDAgMCAwIDguNTc0IDguNTc1IDguNTg0IDguNTg0IDAgMCAwIDguNTgyLTguNTgydi01Ny4xM2E4LjU3IDguNTcgMCAwIDAtMi40MjYtNy4yOTUgOC41NCA4LjU0IDAgMCAwLTUuMzM3LTIuNDg0IDkgOSAwIDAgMC0uODItLjAzOEgzMi42MzZhOC41ODQgOC41ODQgMCAwIDAgMCAxNy4xNjdoMzcuNzNMMzkuNDcyIDY3LjUwOWgtMy45NzdjLTYuMzE2IDAtMTEuNDM1IDUuMTItMTEuNDM1IDExLjQzN3YzLjk3N0wwIDEwNi45OTJjNC42MDYtMTMuOTkgNC42MDYtMTUuMjg1IDQuNjA2LTIwLjYwMVYyOC4wMjhDNC42MDYgMTIuNTUgMTcuMTU2IDAgMzIuNjM1IDBIOTAuOTdDMTA2LjQ1MiAwIDExOSAxMi41NSAxMTkgMjguMDI4djU4LjM2M2MwIDE1LjQ4LTEyLjU0OCAyOC4wMjgtMjguMDMgMjguMDI4SDMyLjYzNmMtNS4wMDYuMDA5LTYuMjQzLjAwOS0yMC4zNjkgNC41ODEiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCAxMTkgMTE5Ij48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Im0xMi4yNjYgMTE5IDI0LjAyLTI0LjAyNWgzLjc4NWM2LjMxNiAwIDExLjQzNS01LjEyIDExLjQzNS0xMS40MzV2LTMuNzg4bDMwLjg5MS0zMC44OThWODYuNGE4LjU4IDguNTggMCAwIDAgOC41NzQgOC41NzUgOC41ODQgOC41ODQgMCAwIDAgOC41ODItOC41ODJ2LTU3LjEzYTguNTcgOC41NyAwIDAgMC0yLjQyNi03LjI5NSA4LjU0IDguNTQgMCAwIDAtNS4zMzctMi40ODQgOSA5IDAgMCAwLS44Mi0uMDM4SDMyLjYzNmE4LjU4NCA4LjU4NCAwIDAgMCAwIDE3LjE2N2gzNy43M0wzOS40NzIgNjcuNTA5aC0zLjk3N2MtNi4zMTYgMC0xMS40MzUgNS4xMi0xMS40MzUgMTEuNDM3djMuOTc3TDAgMTA2Ljk5MmM0LjYwNi0xMy45OSA0LjYwNi0xNS4yODUgNC42MDYtMjAuNjAxVjI4LjAyOEM0LjYwNiAxMi41NSAxNy4xNTYgMCAzMi42MzUgMEg5MC45N0MxMDYuNDUyIDAgMTE5IDEyLjU1IDExOSAyOC4wMjh2NTguMzYzYzAgMTUuNDgtMTIuNTQ4IDI4LjAyOC0yOC4wMyAyOC4wMjhIMzIuNjM2Yy01LjAwNi4wMDktNi4yNDMuMDA5LTIwLjM2OSA0LjU4MSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type FlowableLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Flowable, brand colour #E84C3D. */
export function FlowableLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Flowable", style, ...props }: FlowableLogoProps) {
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

export default FlowableLogo;
