// 1Password logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxNDVmZTQiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDBjNi42MjcgMCAxMiA1LjM3MyAxMiAxMiAwIDYuNjI4LTUuMzczIDEyLTEyIDEyUzAgMTguNjI4IDAgMTJDMCA1LjM3MyA1LjM3MyAwIDEyIDBtLS44OTMgNC44NmMtLjQ4NSAwLS43MjcuMDAxLS45MTMuMDk1YS44Ny44NyAwIDAgMC0uMzc4LjM3OWMtLjA5NC4xODUtLjA5NS40MjgtLjA5NS45MTJ2Mi43NDdjMCAuMTIgMCAuMTgyLjAxNi4yMzhxLjAyLjA3NS4wNjUuMTM4YTEgMSAwIDAgMCAuMTc1LjE2MmwuNjk1LjU2NGMuMTEzLjA5Mi4xNy4xMzkuMTkuMTk0YS4yMi4yMiAwIDAgMSAwIC4xNWMtLjAyLjA1Ni0uMDc3LjEwMi0uMTkuMTk0bC0uNjk1LjU2NGExIDEgMCAwIDAtLjE3NS4xNjIuNC40IDAgMCAwLS4wNjUuMTM4IDEgMSAwIDAgMC0uMDE2LjIzOHY2LjAxOWMwIC40ODUgMCAuNzI4LjA5NS45MTNhLjg3Ljg3IDAgMCAwIC4zNzguMzc4Yy4xODYuMDk0LjQyOC4wOTQuOTEzLjA5NGgxLjc4NmMuNDg1IDAgLjcyNyAwIC45MTMtLjA5NGEuODcuODcgMCAwIDAgLjM3OC0uMzc4Yy4wOTUtLjE4NS4wOTUtLjQyOC4wOTUtLjkxM3YtMi43NDdjMC0uMTIgMC0uMTgyLS4wMTYtLjIzOGEuNC40IDAgMCAwLS4wNjUtLjEzOCAxIDEgMCAwIDAtLjE3NS0uMTYybC0uNjk1LS41NjRjLS4xMTMtLjA5Mi0uMTctLjEzOC0uMTkxLS4xOTNhLjIyLjIyIDAgMCAxIDAtLjE1MmMuMDItLjA1NS4wNzgtLjEuMTktLjE5M2wuNjk2LS41NjRhMSAxIDAgMCAwIC4xNzUtLjE2Mi40LjQgMCAwIDAgLjA2NS0uMTM4IDEgMSAwIDAgMCAuMDE2LS4yMzhWNi4yNDZjMC0uNDg0IDAtLjcyNy0uMDk1LS45MTJhLjg3Ljg3IDAgMCAwLS4zNzgtLjM3OWMtLjE4Ni0uMDk0LS40MjgtLjA5NC0uOTEzLS4wOTRaIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMGM2LjYyNyAwIDEyIDUuMzczIDEyIDEyIDAgNi42MjgtNS4zNzMgMTItMTIgMTJTMCAxOC42MjggMCAxMkMwIDUuMzczIDUuMzczIDAgMTIgMG0tLjg5MyA0Ljg2Yy0uNDg1IDAtLjcyNy4wMDEtLjkxMy4wOTVhLjg3Ljg3IDAgMCAwLS4zNzguMzc5Yy0uMDk0LjE4NS0uMDk1LjQyOC0uMDk1LjkxMnYyLjc0N2MwIC4xMiAwIC4xODIuMDE2LjIzOHEuMDIuMDc1LjA2NS4xMzhhMSAxIDAgMCAwIC4xNzUuMTYybC42OTUuNTY0Yy4xMTMuMDkyLjE3LjEzOS4xOS4xOTRhLjIyLjIyIDAgMCAxIDAgLjE1Yy0uMDIuMDU2LS4wNzcuMTAyLS4xOS4xOTRsLS42OTUuNTY0YTEgMSAwIDAgMC0uMTc1LjE2Mi40LjQgMCAwIDAtLjA2NS4xMzggMSAxIDAgMCAwLS4wMTYuMjM4djYuMDE5YzAgLjQ4NSAwIC43MjguMDk1LjkxM2EuODcuODcgMCAwIDAgLjM3OC4zNzhjLjE4Ni4wOTQuNDI4LjA5NC45MTMuMDk0aDEuNzg2Yy40ODUgMCAuNzI3IDAgLjkxMy0uMDk0YS44Ny44NyAwIDAgMCAuMzc4LS4zNzhjLjA5NS0uMTg1LjA5NS0uNDI4LjA5NS0uOTEzdi0yLjc0N2MwLS4xMiAwLS4xODItLjAxNi0uMjM4YS40LjQgMCAwIDAtLjA2NS0uMTM4IDEgMSAwIDAgMC0uMTc1LS4xNjJsLS42OTUtLjU2NGMtLjExMy0uMDkyLS4xNy0uMTM4LS4xOTEtLjE5M2EuMjIuMjIgMCAwIDEgMC0uMTUyYy4wMi0uMDU1LjA3OC0uMS4xOS0uMTkzbC42OTYtLjU2NGExIDEgMCAwIDAgLjE3NS0uMTYyLjQuNCAwIDAgMCAuMDY1LS4xMzggMSAxIDAgMCAwIC4wMTYtLjIzOFY2LjI0NmMwLS40ODQgMC0uNzI3LS4wOTUtLjkxMmEuODcuODcgMCAwIDAtLjM3OC0uMzc5Yy0uMTg2LS4wOTQtLjQyOC0uMDk0LS45MTMtLjA5NFoiLz48L3N2Zz4K\") center / contain no-repeat";

export type Logo1passwordProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** 1Password, brand colour #145FE4. */
export function Logo1password({ size = 48, variant = "icon", color = "currentColor", alt = "1Password", style, ...props }: Logo1passwordProps) {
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

export default Logo1password;
