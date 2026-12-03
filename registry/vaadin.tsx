// Vaadin logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMGI0ZjAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEuMTY2LjUyMUMuNTA2LjUyMSAwIDEuMDU1IDAgMS43MTV2MS45N2MwIDIuMzE2IDEuMDU0IDMuNDczIDMuNTAyIDMuNDczaDUuNDNjMS42MjMgMCAxLjc4My42ODUgMS43ODMgMS4zNXEwIC4xLjAxMi4xOTNhMS4yNjggMS4yNjggMCAwIDAgMi41MzEtLjAwNGMuMDA3LS4wNjIuMDEyLS4xMjEuMDEyLS4xOSAwLS42NjQuMTYtMS4zNDkgMS43ODMtMS4zNDloNS40M0MyMi45MyA3LjE1OCAyNCA2LjAwMSAyNCAzLjY4NlYxLjcxNWMwLS42Ni0uNTI0LTEuMTk0LTEuMTg0LTEuMTk0cy0xLjE4OS41MzQtMS4xODkgMS4xOTRsLS4wMDQuNjg1YzAgLjc0Ni0uNDc2IDEuMjctMS41OTQgMS4yN2gtNS4zMjJjLTIuNDIyIDAtMi42MDggMS43OTYtMi42ODcgMi43NDhoLS4wNTVjLS4wOC0uOTUyLS4yNjYtMi43NDgtMi42ODgtMi43NDhIMy45NTVjLTEuMTE4IDAtMS42MjktLjU0NC0xLjYyOS0xLjI5di0uNjY1YzAtLjY2LS41LTEuMTk0LTEuMTYtMS4xOTRtNS44NzUgMTAuNTUzYTEuNTg2IDEuNTg2IDAgMCAwLTEuMzc1IDIuMzcxYzEuNjU3IDMuMDYgMy4zMDggNi4xMyA0Ljk2NyA5LjE4NGExLjQxNSAxLjQxNSAwIDAgMCAyLjU4Ni4wMmwuMDMzLS4wNiA0Ljk0NS05LjE0MmExLjU4NyAxLjU4NyAwIDAgMC0xLjM3Ny0yLjM3M2MtLjcwMiAwLTEuMTc5LjM0NS0xLjUwMiAxLjA4MmwtMy4zODYgNi4zMTMtMy4zODMtNi4zMDVjLS4zMjYtLjc0NS0uODA1LTEuMDktMS41MDgtMS4wOSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMS4xNjYuNTIxQy41MDYuNTIxIDAgMS4wNTUgMCAxLjcxNXYxLjk3YzAgMi4zMTYgMS4wNTQgMy40NzMgMy41MDIgMy40NzNoNS40M2MxLjYyMyAwIDEuNzgzLjY4NSAxLjc4MyAxLjM1cTAgLjEuMDEyLjE5M2ExLjI2OCAxLjI2OCAwIDAgMCAyLjUzMS0uMDA0Yy4wMDctLjA2Mi4wMTItLjEyMS4wMTItLjE5IDAtLjY2NC4xNi0xLjM0OSAxLjc4My0xLjM0OWg1LjQzQzIyLjkzIDcuMTU4IDI0IDYuMDAxIDI0IDMuNjg2VjEuNzE1YzAtLjY2LS41MjQtMS4xOTQtMS4xODQtMS4xOTRzLTEuMTg5LjUzNC0xLjE4OSAxLjE5NGwtLjAwNC42ODVjMCAuNzQ2LS40NzYgMS4yNy0xLjU5NCAxLjI3aC01LjMyMmMtMi40MjIgMC0yLjYwOCAxLjc5Ni0yLjY4NyAyLjc0OGgtLjA1NWMtLjA4LS45NTItLjI2Ni0yLjc0OC0yLjY4OC0yLjc0OEgzLjk1NWMtMS4xMTggMC0xLjYyOS0uNTQ0LTEuNjI5LTEuMjl2LS42NjVjMC0uNjYtLjUtMS4xOTQtMS4xNi0xLjE5NG01Ljg3NSAxMC41NTNhMS41ODYgMS41ODYgMCAwIDAtMS4zNzUgMi4zNzFjMS42NTcgMy4wNiAzLjMwOCA2LjEzIDQuOTY3IDkuMTg0YTEuNDE1IDEuNDE1IDAgMCAwIDIuNTg2LjAybC4wMzMtLjA2IDQuOTQ1LTkuMTQyYTEuNTg3IDEuNTg3IDAgMCAwLTEuMzc3LTIuMzczYy0uNzAyIDAtMS4xNzkuMzQ1LTEuNTAyIDEuMDgybC0zLjM4NiA2LjMxMy0zLjM4My02LjMwNWMtLjMyNi0uNzQ1LS44MDUtMS4wOS0xLjUwOC0xLjA5Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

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
