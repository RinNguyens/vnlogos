// Vaadin logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMGI0ZjAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEuMTY2LjUyMUMuNTA2LjUyMSAwIDEuMDU1IDAgMS43MTV2MS45N2MwIDIuMzE2IDEuMDU0IDMuNDczIDMuNTAyIDMuNDczaDUuNDNjMS42MjMgMCAxLjc4My42ODUgMS43ODMgMS4zNXEwIC4xLjAxMi4xOTNhMS4yNjggMS4yNjggMCAwIDAgMi41MzEtLjAwNGMuMDA3LS4wNjIuMDEyLS4xMjEuMDEyLS4xOSAwLS42NjQuMTYtMS4zNDkgMS43ODMtMS4zNDloNS40M0MyMi45MyA3LjE1OCAyNCA2LjAwMSAyNCAzLjY4NlYxLjcxNWMwLS42Ni0uNTI0LTEuMTk0LTEuMTg0LTEuMTk0cy0xLjE4OS41MzQtMS4xODkgMS4xOTRsLS4wMDQuNjg1YzAgLjc0Ni0uNDc2IDEuMjctMS41OTQgMS4yN2gtNS4zMjJjLTIuNDIyIDAtMi42MDggMS43OTYtMi42ODcgMi43NDhoLS4wNTVjLS4wOC0uOTUyLS4yNjYtMi43NDgtMi42ODgtMi43NDhIMy45NTVjLTEuMTE4IDAtMS42MjktLjU0NC0xLjYyOS0xLjI5di0uNjY1YzAtLjY2LS41LTEuMTk0LTEuMTYtMS4xOTRtNS44NzUgMTAuNTUzYTEuNTg2IDEuNTg2IDAgMCAwLTEuMzc1IDIuMzcxYzEuNjU3IDMuMDYgMy4zMDggNi4xMyA0Ljk2NyA5LjE4NGExLjQxNSAxLjQxNSAwIDAgMCAyLjU4Ni4wMmwuMDMzLS4wNiA0Ljk0NS05LjE0MmExLjU4NyAxLjU4NyAwIDAgMC0xLjM3Ny0yLjM3M2MtLjcwMiAwLTEuMTc5LjM0NS0xLjUwMiAxLjA4MmwtMy4zODYgNi4zMTMtMy4zODMtNi4zMDVjLS4zMjYtLjc0NS0uODA1LTEuMDktMS41MDgtMS4wOSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMS4xNy41MkMuNS41MiAwIDEuMDUgMCAxLjcydjEuOTdDMCA2IDEuMDUgNy4xNSAzLjUgNy4xNWg1LjQzYzEuNjIgMCAxLjc4LjY4IDEuNzggMS4zNWwuMDIuMmExLjI3IDEuMjcgMCAwIDAgMi41My0uMDFsLjAxLS4yYzAtLjY2LjE2LTEuMzQgMS43OC0xLjM0aDUuNDNDMjIuOTMgNy4xNiAyNCA2IDI0IDMuNjlWMS43MmExLjE4IDEuMTggMCAxIDAtMi4zNyAwdi42OGMwIC43NS0uNDggMS4yNy0xLjYgMS4yN0gxNC43Yy0yLjQzIDAtMi42MSAxLjgtMi42OSAyLjc1aC0uMDZjLS4wOC0uOTUtLjI2LTIuNzUtMi42OC0yLjc1SDMuOTZjLTEuMTIgMC0xLjYzLS41NC0xLjYzLTEuMjl2LS42NmMwLS42Ni0uNS0xLjItMS4xNi0xLjJtNS44NyAxMC41NWExLjYgMS42IDAgMCAwLTEuMzcgMi4zOHEyLjQ3IDQuNiA0Ljk2IDkuMThhMS40MiAxLjQyIDAgMCAwIDIuNTkuMDJsLjAzLS4wNiA0Ljk1LTkuMTRhMS42IDEuNiAwIDAgMC0xLjM4LTIuMzhxLTEuMDQtLjAxLTEuNSAxLjA5bC0zLjM5IDYuMy0zLjM4LTYuM2MtLjMzLS43NC0uOC0xLjA5LTEuNS0xLjA5Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type VaadinLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Vaadin, brand colour #00B4F0. */
export function VaadinLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Vaadin", style, ...props }: VaadinLogoProps) {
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

export default VaadinLogo;
