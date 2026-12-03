// WakaTime logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDBDNS4zNzMgMCAwIDUuMzczIDAgMTJzNS4zNzMgMTIgMTIgMTIgMTItNS4zNzMgMTItMTJTMTguNjI3IDAgMTIgMG0wIDIuODI0YTkuMTc2IDkuMTc2IDAgMSAxIDAgMTguMzUyIDkuMTc2IDkuMTc2IDAgMCAxIDAtMTguMzUybTUuMDk3IDUuMDU4Yy0uMzI3IDAtLjYxLjE5LS43NjQuNDUtMS4wMjUgMS40NjMtMi4yMSAzLjE2Mi0zLjI4OCA0LjcwNmwtLjM4Ny0uNjM2YS45LjkgMCAwIDAtLjc1OS0uNDM5LjkuOSAwIDAgMC0uNzg4LjQ5MmwtLjM1Ny41ODEtMS45OTItMi45NDNhLjkuOSAwIDAgMC0uNzYxLS40NDZjLS41MTQgMC0uOTAzLjQ1Mi0uOTAzLjk2YTEgMSAwIDAgMCAuMjA3LjYxbDIuNzE5IDMuOTZjLjE1Mi4yNzIuNDQuNDcuNzc2LjQ3YS45MS45MSAwIDAgMCAuNzg3LS40ODNjLjA0Ni0uMDcxLjIzLS4zNjguMzE0LS41MDRsLjMyNC41MmMtLjAzNS0uMDQ3LjA3Ni4xMTMuMDg3LjEzLjAyNC4wMzEuMDU0LjA1OS4wNzguMDg1bC4wNTguMDUyYy4wMzYuMDMzLjA4LjA1Ni4xMTUuMDhxLjAzOS4wMjMuMDc2LjA0LjA0NS4wMi4wODguMDM1Yy4wNTguMDI1LjEyMi4wMjcuMTguMDQuMDMxLjAwNC4wNjQuMDAzLjA5Mi4wMDUuMjkgMCAuNTQ2LS4xNDkuNzA3LS4zNiAxLjQtMiAyLjg0Mi00LjA1NSA0LjA5OS01Ljg0OUExIDEgMCAwIDAgMTggOC44NDJjMC0uNTA4LS4zODktLjk2LS45MDMtLjk2Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDBDNS4zNzMgMCAwIDUuMzczIDAgMTJzNS4zNzMgMTIgMTIgMTIgMTItNS4zNzMgMTItMTJTMTguNjI3IDAgMTIgMG0wIDIuODI0YTkuMTc2IDkuMTc2IDAgMSAxIDAgMTguMzUyIDkuMTc2IDkuMTc2IDAgMCAxIDAtMTguMzUybTUuMDk3IDUuMDU4Yy0uMzI3IDAtLjYxLjE5LS43NjQuNDUtMS4wMjUgMS40NjMtMi4yMSAzLjE2Mi0zLjI4OCA0LjcwNmwtLjM4Ny0uNjM2YS45LjkgMCAwIDAtLjc1OS0uNDM5LjkuOSAwIDAgMC0uNzg4LjQ5MmwtLjM1Ny41ODEtMS45OTItMi45NDNhLjkuOSAwIDAgMC0uNzYxLS40NDZjLS41MTQgMC0uOTAzLjQ1Mi0uOTAzLjk2YTEgMSAwIDAgMCAuMjA3LjYxbDIuNzE5IDMuOTZjLjE1Mi4yNzIuNDQuNDcuNzc2LjQ3YS45MS45MSAwIDAgMCAuNzg3LS40ODNjLjA0Ni0uMDcxLjIzLS4zNjguMzE0LS41MDRsLjMyNC41MmMtLjAzNS0uMDQ3LjA3Ni4xMTMuMDg3LjEzLjAyNC4wMzEuMDU0LjA1OS4wNzguMDg1bC4wNTguMDUyYy4wMzYuMDMzLjA4LjA1Ni4xMTUuMDhxLjAzOS4wMjMuMDc2LjA0LjA0NS4wMi4wODguMDM1Yy4wNTguMDI1LjEyMi4wMjcuMTguMDQuMDMxLjAwNC4wNjQuMDAzLjA5Mi4wMDUuMjkgMCAuNTQ2LS4xNDkuNzA3LS4zNiAxLjQtMiAyLjg0Mi00LjA1NSA0LjA5OS01Ljg0OUExIDEgMCAwIDAgMTggOC44NDJjMC0uNTA4LS4zODktLjk2LS45MDMtLjk2Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMEM1LjM3MyAwIDAgNS4zNzMgMCAxMnM1LjM3MyAxMiAxMiAxMiAxMi01LjM3MyAxMi0xMlMxOC42MjcgMCAxMiAwbTAgMi44MjRhOS4xNzYgOS4xNzYgMCAxIDEgMCAxOC4zNTIgOS4xNzYgOS4xNzYgMCAwIDEgMC0xOC4zNTJtNS4wOTcgNS4wNThjLS4zMjcgMC0uNjEuMTktLjc2NC40NS0xLjAyNSAxLjQ2My0yLjIxIDMuMTYyLTMuMjg4IDQuNzA2bC0uMzg3LS42MzZhLjkuOSAwIDAgMC0uNzU5LS40MzkuOS45IDAgMCAwLS43ODguNDkybC0uMzU3LjU4MS0xLjk5Mi0yLjk0M2EuOS45IDAgMCAwLS43NjEtLjQ0NmMtLjUxNCAwLS45MDMuNDUyLS45MDMuOTZhMSAxIDAgMCAwIC4yMDcuNjFsMi43MTkgMy45NmMuMTUyLjI3Mi40NC40Ny43NzYuNDdhLjkxLjkxIDAgMCAwIC43ODctLjQ4M2MuMDQ2LS4wNzEuMjMtLjM2OC4zMTQtLjUwNGwuMzI0LjUyYy0uMDM1LS4wNDcuMDc2LjExMy4wODcuMTMuMDI0LjAzMS4wNTQuMDU5LjA3OC4wODVsLjA1OC4wNTJjLjAzNi4wMzMuMDguMDU2LjExNS4wOHEuMDM5LjAyMy4wNzYuMDQuMDQ1LjAyLjA4OC4wMzVjLjA1OC4wMjUuMTIyLjAyNy4xOC4wNC4wMzEuMDA0LjA2NC4wMDMuMDkyLjAwNS4yOSAwIC41NDYtLjE0OS43MDctLjM2IDEuNC0yIDIuODQyLTQuMDU1IDQuMDk5LTUuODQ5QTEgMSAwIDAgMCAxOCA4Ljg0MmMwLS41MDgtLjM4OS0uOTYtLjkwMy0uOTYiLz48L3N2Zz4K\") center / contain no-repeat";

export type WakatimeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** WakaTime, brand colour #000000. */
export function WakatimeLogo({ size = 48, variant = "icon", color = "currentColor", alt = "WakaTime", style, ...props }: WakatimeLogoProps) {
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

export default WakatimeLogo;
