// Sauce Labs logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2UxMjgyNiIgZD0ibTMxLjI3NiAxNjUuMDQ1IDY4LjIxLjAzMS0zOC4yMDMgNzIuMDUzQzYuMTcgMjAzLjQ4My0xNS4yMjUgMTM0LjA0NCAxMS4zOSA3NS4yMTZjMjkuMTI3LTY0LjM2NSAxMDQuOTA4LTkyLjkzMSAxNjkuMjc0LTYzLjgxTDU3Ljg5OCAxMzQuMTdoMTA5LjMwNmwtODAuMzgzIDgxLjE4IDMzLjE5My02Mi42MjZINDAuNDhhOTIuNCA5Mi40IDAgMCAxLTMuMzc4LTI0LjczYy4wNjMtNTAuMTY1IDQwLjcxNC05MC44MjIgOTAuODgtOTAuODg2IDEuMDcgMCAyLjEyMi4wNyAzLjE4Ni4wN2wxMS43MDItMTEuNzJhMTAxIDEwMSAwIDAgMC0xNC42NzgtMS4wNjVjLTU3LjEyIDAtMTAzLjc0MiA0Ni40NzYtMTAzLjc0MiAxMDMuNjAxYTEwMi42IDEwMi42IDAgMCAwIDYuODI2IDM3LjA1bTE2My40MS0xNDYuMTljNTUuMTUgMzMuNjQ2IDc2LjU1MiAxMDMuMTI0IDQ5LjkwNSAxNjEuOTctMjkuMTQ2IDY0LjM1My0xMDQuOTQgOTIuOS0xNjkuMjkzIDYzLjc1NGwxMjEuODMtMTIyLjc2Nkg4Ny41MjFsODEuNjItODEuMjMtMzMuMjA3IDYyLjY5aDc5LjUyM2MzLjQxNiAxMS40OTcgMy40MTYgMjQuNzIyIDMuNDE2IDI0LjcyMi0uMDY0IDUwLjE2Ni00MC43MiA5MC44MTYtOTAuODg2IDkwLjg4LTEuMTk5IDAtMi4zOS0uMDgzLTMuNTgyLS4wODNsLTExLjU4NyAxMS43MDJhMTA1IDEwNSAwIDAgMCAxNS4xNjkgMS4xMDMgMTAzLjYgMTAzLjYgMCAwIDAgMzcuMjYtNi45MWM1My4zNTItMjAuNTM1IDc5Ljk1NS04MC40MjYgNTkuNDItMTMzLjc3OWgtNjguMTl6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjMuNDM0IDcuMzQ0YTMuMDIgMy4wMiAwIDAgMC0yLjQzNS0xLjIyaC03bC0yIDUuODc2aDQuODM4bC0yIDUuODc2SDEwTDggMjMuNzVoOWMxLjI5MSAwIDIuNDM4LS44MDkgMi44NDctMi4wMDlsMy45OTktMTEuNzVhMi44OSAyLjg5IDAgMCAwLS40MTItMi42NDdNMTAgMTEuOTk5SDcuMTYybDItNS44NzZoNC44MzdMMTYgLjI1SDdjLTEuMjkxIDAtMi40MzguODA5LTIuODQ3IDIuMDA5TC4xNTQgMTQuMDA4YTIuODkgMi44OSAwIDAgMCAuNDEyIDIuNjQ3IDMuMDIgMy4wMiAwIDAgMCAyLjQzNSAxLjIyaDdsMi01Ljg3NnoiLz48L3N2Zz4K\") center / contain no-repeat";

export type SaucelabsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Sauce Labs, brand colour #3DDC91. */
export function SaucelabsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Sauce Labs", style, ...props }: SaucelabsLogoProps) {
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

export default SaucelabsLogo;
