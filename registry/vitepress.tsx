// VitePress logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM1YzczZTciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE3LjAyOS4wMDFhMiAyIDAgMCAwLS4xODcuMDE4TDQuMDg1IDEuODMzQTEuODYgMS44NiAwIDAgMCAyLjUxOCAzLjk0bDIuNTYgMTguNDU3YTEuODQ2IDEuODQ2IDAgMCAwIDIuMDggMS41ODZsMTIuNzU3LTEuODE2YTEuODYgMS44NiAwIDAgMCAxLjU2Ny0yLjEwNmwtMi41Ni0xOC40NTVBMS44NSAxLjg1IDAgMCAwIDE3LjAyOSAwbS4xMjcuOTMyYS45MjYuOTI2IDAgMCAxIC44NTMuOGwyLjU2IDE4LjQ1OGEuOTMuOTMgMCAwIDEtLjc4MiAxLjA1M0w3LjAzIDIzLjA1OGEuOTIuOTIgMCAwIDEtMS4wNC0uNzkzTDMuNDMgMy44MWEuOTMuOTMgMCAwIDEgLjc4My0xLjA1M0wxNi45Ny45NDFhMSAxIDAgMCAxIC4xODYtLjAwOG0tMy42NDQgNS4zNTRMOS45NjcgNy41MjFhLjEzNi4xMzYgMCAwIDAtLjA5LjE0MWwuMzE4IDMuODdjLjAwOC4wOS4xLjE0OS4xODQuMTE2bC45ODItLjM3OGEuMTM2LjEzNiAwIDAgMSAuMTg0LjEzNmwtLjA5IDEuNTRjLS4wMDYuMTAzLjEuMTc2LjE5My4xMzJsLjYtLjI4MWMuMDkzLS4wNDQuMTk4LjAzLjE5Mi4xMzVsLS4xNDcgMi40MThjLS4wMS4xNS4xOTUuMjAzLjI1OC4wNjZsLjA0LS4wOTJMMTQuNzE2IDguOWMuMDM1LS4xMDctLjA2Ni0uMjEtLjE3Mi0uMTczbC0xLjAxOC4zNTFjLS4wOTUuMDMzLS4xOTEtLjA0OS0uMTc3LS4xNWwuMzQzLTIuNDlhLjEzNy4xMzcgMCAwIDAtLjE0Mi0uMTU3Yy0uMDE2IDAtLjA0Mi4wMDktLjAzNy4wMDZ6bTIuODIyLjc5OWEuMy4zIDAgMCAwLS4wOC4wMTRMMTQgNy44NWwtLjA3Ni41Ni40NTUtLjE1NmEuNjM2LjYzNiAwIDAgMSAuODEuODAzbC0yLjEzIDYuNDQ5LS4wNTMuMTE3YS42NC42NCAwIDAgMS0uNzM4LjM1Mi42NC42NCAwIDAgMS0uNDczLS42NTdsLjExLTEuODA4YS42MzguNjM4IDAgMCAxLS45NDgtLjU5NGwuMDU3LS45NzYtLjQ1NC4xNzVhLjY0LjY0IDAgMCAxLS44NjMtLjU0M0w5LjQ1MyA4LjZsLTMuMDYyLS4xMjNjLS4yMy0uMDEtLjM2NC4yNTUtLjIyMy40NGw2LjI5IDguMjNhLjI3LjI3IDAgMCAwIC40NjgtLjA2OWwzLjY2OC05LjYxOWEuMjc1LjI3NSAwIDAgMC0uMjYtLjM3MyIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMTcuMDMgMC0uMTkuMDJMNC4xIDEuODNhMS44NiAxLjg2IDAgMCAwLTEuNTcgMi4xMUw1LjA4IDIyLjRhMS44NSAxLjg1IDAgMCAwIDIuMDggMS41OGwxMi43Ni0xLjgxYTEuODYgMS44NiAwIDAgMCAxLjU2LTIuMUwxOC45MiAxLjZhMS44NSAxLjg1IDAgMCAwLTEuOS0xLjZtLjE0LjkzYS45LjkgMCAwIDEgLjg1LjhsMi41NiAxOC40NmEuOTMuOTMgMCAwIDEtLjc4IDEuMDVMNy4wMyAyMy4wNmEuOS45IDAgMCAxLTEuMDQtLjhMMy40MyAzLjgyYS45My45MyAwIDAgMSAuNzgtMS4wNUwxNi45Ny45NHpNMTMuNSA2LjI4IDkuOTcgNy41MmEuMTQuMTQgMCAwIDAtLjEuMTRsLjMzIDMuODdjMCAuMS4xLjE1LjE4LjEybC45OC0uMzhhLjE0LjE0IDAgMCAxIC4xOC4xNGwtLjA5IDEuNTRjMCAuMS4xLjE3LjIuMTNsLjYtLjI4Yy4xLS4wNS4yLjAzLjE5LjEzbC0uMTUgMi40MmMwIC4xNS4yLjIuMjYuMDdsLjA0LS4xIDIuMTMtNi40MmMuMDMtLjEtLjA3LS4yMS0uMTgtLjE3bC0xLjAxLjM1Yy0uMS4wMy0uMi0uMDUtLjE4LS4xNWwuMzQtMi41YS4xNC4xNCAwIDAgMC0uMTQtLjE1em0yLjgyLjgtLjA4LjAxLTIuMjUuNzUtLjA4LjU2LjQ2LS4xNmEuNjQuNjQgMCAwIDEgLjguOGwtMi4xMiA2LjQ2LS4wNS4xMWEuNjQuNjQgMCAwIDEtLjc0LjM2LjY0LjY0IDAgMCAxLS40Ny0uNjZsLjEtMS44MWEuNjQuNjQgMCAwIDEtLjk0LS42bC4wNS0uOTctLjQ1LjE4YS42NC42NCAwIDAgMS0uODYtLjU1TDkuNDUgOC42IDYuNCA4LjQ4Yy0uMjMtLjAxLS4zNi4yNS0uMjIuNDRsNi4yOSA4LjIzYS4yNy4yNyAwIDAgMCAuNDctLjA3bDMuNjYtOS42MmEuMjguMjggMCAwIDAtLjI2LS4zNyIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type VitepressLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** VitePress, brand colour #5C73E7. */
export function VitepressLogo({ size = 48, variant = "icon", color = "currentColor", alt = "VitePress", style, ...props }: VitepressLogoProps) {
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

export default VitepressLogo;
