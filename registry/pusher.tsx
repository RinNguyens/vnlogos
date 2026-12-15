// Pusher logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDM5NiI+PHBhdGggZmlsbD0iIzMwMGQ0ZiIgZD0iTTEyOCAzOTQuNnYtOTkuMWwuMy0uNSAxMjcuNC03My41LjMtLjV2LTI4LjJhLjYuNiAwIDAgMC0uOS0uNUwxMjkgMjY1LjFhLjYuNiAwIDAgMS0uOS0uNXYtMjguMnEwLS4zLjMtLjVsMTI3LjQtNzMuNS4zLS41di0yOC4yYS42LjYgMCAwIDAtLjktLjVMMTI5IDIwNmEuNi42IDAgMCAxLS45LS41di0yOC4xcTAtLjMuMy0uNWwxMjcuNC03My41LjMtLjVWNzQuM2ExIDEgMCAwIDAtLjYtMUwxMjguNi4yYTEgMSAwIDAgMC0xLjIgMEwxMDMuMyAxNGEuNi42IDAgMCAwIDAgMWwxMjYuMiA3Mi44YS42LjYgMCAwIDEgMCAxbC0yNC4xIDE0aC0xLjJMNzcuNCAyOS42YTEgMSAwIDAgMC0xLjMgMGwtMjQgMTMuOWEuNi42IDAgMCAwIDAgMWwxMjYuMiA3Mi44YS42LjYgMCAwIDEgMCAxbC0yNC4xIDE0YTEgMSAwIDAgMS0xLjMgMEwyNi4yIDU5LjJhMSAxIDAgMCAwLTEuMyAwTDAgNzMuN3YyNDcuN3EwIC4zLjMuNWwyNC40IDE0YS42LjYgMCAwIDAgLjktLjR2LTI0NmEuNi42IDAgMCAxIC45LS42TDUwLjkgMTAzcS4zLjIuMy42djI0Ny4zcTAgLjMuMy41bDI0LjQgMTQuMWEuNi42IDAgMCAwIDEtLjVWMTE5YS42LjYgMCAwIDEgLjgtLjVsMjQuNCAxNCAuMy42djI0Ny40bC4zLjUgMjQuNSAxNGEuNi42IDAgMCAwIC44LS41Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDM5NiI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTEyOCAzOTQuNnYtOTkuMWwuMy0uNSAxMjcuNC03My41LjMtLjV2LTI4LjJhLjYuNiAwIDAgMC0uOS0uNUwxMjkgMjY1LjFhLjYuNiAwIDAgMS0uOS0uNXYtMjguMnEwLS4zLjMtLjVsMTI3LjQtNzMuNS4zLS41di0yOC4yYS42LjYgMCAwIDAtLjktLjVMMTI5IDIwNmEuNi42IDAgMCAxLS45LS41di0yOC4xcTAtLjMuMy0uNWwxMjcuNC03My41LjMtLjVWNzQuM2ExIDEgMCAwIDAtLjYtMUwxMjguNi4yYTEgMSAwIDAgMC0xLjIgMEwxMDMuMyAxNGEuNi42IDAgMCAwIDAgMWwxMjYuMiA3Mi44YS42LjYgMCAwIDEgMCAxbC0yNC4xIDE0aC0xLjJMNzcuNCAyOS42YTEgMSAwIDAgMC0xLjMgMGwtMjQgMTMuOWEuNi42IDAgMCAwIDAgMWwxMjYuMiA3Mi44YS42LjYgMCAwIDEgMCAxbC0yNC4xIDE0YTEgMSAwIDAgMS0xLjMgMEwyNi4yIDU5LjJhMSAxIDAgMCAwLTEuMyAwTDAgNzMuN3YyNDcuN3EwIC4zLjMuNWwyNC40IDE0YS42LjYgMCAwIDAgLjktLjR2LTI0NmEuNi42IDAgMCAxIC45LS42TDUwLjkgMTAzcS4zLjIuMy42djI0Ny4zcTAgLjMuMy41bDI0LjQgMTQuMWEuNi42IDAgMCAwIDEtLjVWMTE5YS42LjYgMCAwIDEgLjgtLjVsMjQuNCAxNCAuMy42djI0Ny40bC4zLjUgMjQuNSAxNGEuNi42IDAgMCAwIC44LS41Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMjMuOTd2LTYuMDJsLjAyLS4wMyA3LjczLTQuNDcuMDItLjAzdi0xLjdhLjA0LjA0IDAgMCAwLS4wNi0uMDRsLTcuNjYgNC40MmEuMDQuMDQgMCAwIDEtLjA1LS4wM3YtMS43MWwuMDItLjAzIDcuNzMtNC40Ni4wMi0uMDR2LTEuN2EuMDQuMDQgMCAwIDAtLjA1LS4wNGwtNy42NyA0LjQzYS4wNC4wNCAwIDAgMS0uMDUtLjA0di0xLjdsLjAyLS4wNCA3LjczLTQuNDYuMDItLjAzVjQuNTFsLS4wNC0uMDYtNy43LTQuNDRoLS4wN0wxMC41Ljg2YS4wNC4wNCAwIDAgMCAwIC4wNmw3LjY2IDQuNDJhLjA0LjA0IDAgMCAxIDAgLjA2bC0xLjQ2Ljg1aC0uMDdMOC45MyAxLjhoLS4wOGwtMS40Ni44NWEuMDQuMDQgMCAwIDAgMCAuMDZsNy42NiA0LjQyYS4wNC4wNCAwIDAgMSAwIC4wN2wtMS40Ni44NGgtLjA4TDUuODIgMy42aC0uMDhsLTEuNS44N3YxNS4wNWwuMDEuMDMgMS40OC44NmEuMDQuMDQgMCAwIDAgLjA1LS4wM1Y1LjQzYS4wNC4wNCAwIDAgMSAuMDYtLjAzbDEuNDguODYuMDIuMDN2MTUuMDNsLjAyLjAzIDEuNDguODVhLjA0LjA0IDAgMCAwIC4wNS0uMDNWNy4yM2EuMDQuMDQgMCAwIDEgLjA2LS4wM2wxLjQ4Ljg1LjAyLjAzdjE1LjAzbC4wMS4wMyAxLjQ5Ljg2YS4wNC4wNCAwIDAgMCAuMDUtLjAzIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type PusherLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Pusher, brand colour #300D4F. */
export function PusherLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Pusher", style, ...props }: PusherLogoProps) {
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

export default PusherLogo;
