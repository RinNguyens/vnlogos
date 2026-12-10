// VitePress logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM1YzczZTciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE3LjAyOS4wMDFhMiAyIDAgMCAwLS4xODcuMDE4TDQuMDg1IDEuODMzQTEuODYgMS44NiAwIDAgMCAyLjUxOCAzLjk0bDIuNTYgMTguNDU3YTEuODQ2IDEuODQ2IDAgMCAwIDIuMDggMS41ODZsMTIuNzU3LTEuODE2YTEuODYgMS44NiAwIDAgMCAxLjU2Ny0yLjEwNmwtMi41Ni0xOC40NTVBMS44NSAxLjg1IDAgMCAwIDE3LjAyOSAwbS4xMjcuOTMyYS45MjYuOTI2IDAgMCAxIC44NTMuOGwyLjU2IDE4LjQ1OGEuOTMuOTMgMCAwIDEtLjc4MiAxLjA1M0w3LjAzIDIzLjA1OGEuOTIuOTIgMCAwIDEtMS4wNC0uNzkzTDMuNDMgMy44MWEuOTMuOTMgMCAwIDEgLjc4My0xLjA1M0wxNi45Ny45NDFhMSAxIDAgMCAxIC4xODYtLjAwOG0tMy42NDQgNS4zNTRMOS45NjcgNy41MjFhLjEzNi4xMzYgMCAwIDAtLjA5LjE0MWwuMzE4IDMuODdjLjAwOC4wOS4xLjE0OS4xODQuMTE2bC45ODItLjM3OGEuMTM2LjEzNiAwIDAgMSAuMTg0LjEzNmwtLjA5IDEuNTRjLS4wMDYuMTAzLjEuMTc2LjE5My4xMzJsLjYtLjI4MWMuMDkzLS4wNDQuMTk4LjAzLjE5Mi4xMzVsLS4xNDcgMi40MThjLS4wMS4xNS4xOTUuMjAzLjI1OC4wNjZsLjA0LS4wOTJMMTQuNzE2IDguOWMuMDM1LS4xMDctLjA2Ni0uMjEtLjE3Mi0uMTczbC0xLjAxOC4zNTFjLS4wOTUuMDMzLS4xOTEtLjA0OS0uMTc3LS4xNWwuMzQzLTIuNDlhLjEzNy4xMzcgMCAwIDAtLjE0Mi0uMTU3Yy0uMDE2IDAtLjA0Mi4wMDktLjAzNy4wMDZ6bTIuODIyLjc5OWEuMy4zIDAgMCAwLS4wOC4wMTRMMTQgNy44NWwtLjA3Ni41Ni40NTUtLjE1NmEuNjM2LjYzNiAwIDAgMSAuODEuODAzbC0yLjEzIDYuNDQ5LS4wNTMuMTE3YS42NC42NCAwIDAgMS0uNzM4LjM1Mi42NC42NCAwIDAgMS0uNDczLS42NTdsLjExLTEuODA4YS42MzguNjM4IDAgMCAxLS45NDgtLjU5NGwuMDU3LS45NzYtLjQ1NC4xNzVhLjY0LjY0IDAgMCAxLS44NjMtLjU0M0w5LjQ1MyA4LjZsLTMuMDYyLS4xMjNjLS4yMy0uMDEtLjM2NC4yNTUtLjIyMy40NGw2LjI5IDguMjNhLjI3LjI3IDAgMCAwIC40NjgtLjA2OWwzLjY2OC05LjYxOWEuMjc1LjI3NSAwIDAgMC0uMjYtLjM3MyIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTcuMDI5LjAwMWEyIDIgMCAwIDAtLjE4Ny4wMThMNC4wODUgMS44MzNBMS44NiAxLjg2IDAgMCAwIDIuNTE4IDMuOTRsMi41NiAxOC40NTdhMS44NDYgMS44NDYgMCAwIDAgMi4wOCAxLjU4NmwxMi43NTctMS44MTZhMS44NiAxLjg2IDAgMCAwIDEuNTY3LTIuMTA2bC0yLjU2LTE4LjQ1NUExLjg1IDEuODUgMCAwIDAgMTcuMDI5IDBtLjEyNy45MzJhLjkyNi45MjYgMCAwIDEgLjg1My44bDIuNTYgMTguNDU4YS45My45MyAwIDAgMS0uNzgyIDEuMDUzTDcuMDMgMjMuMDU4YS45Mi45MiAwIDAgMS0xLjA0LS43OTNMMy40MyAzLjgxYS45My45MyAwIDAgMSAuNzgzLTEuMDUzTDE2Ljk3Ljk0MWExIDEgMCAwIDEgLjE4Ni0uMDA4bS0zLjY0NCA1LjM1NEw5Ljk2NyA3LjUyMWEuMTM2LjEzNiAwIDAgMC0uMDkuMTQxbC4zMTggMy44N2MuMDA4LjA5LjEuMTQ5LjE4NC4xMTZsLjk4Mi0uMzc4YS4xMzYuMTM2IDAgMCAxIC4xODQuMTM2bC0uMDkgMS41NGMtLjAwNi4xMDMuMS4xNzYuMTkzLjEzMmwuNi0uMjgxYy4wOTMtLjA0NC4xOTguMDMuMTkyLjEzNWwtLjE0NyAyLjQxOGMtLjAxLjE1LjE5NS4yMDMuMjU4LjA2NmwuMDQtLjA5MkwxNC43MTYgOC45Yy4wMzUtLjEwNy0uMDY2LS4yMS0uMTcyLS4xNzNsLTEuMDE4LjM1MWMtLjA5NS4wMzMtLjE5MS0uMDQ5LS4xNzctLjE1bC4zNDMtMi40OWEuMTM3LjEzNyAwIDAgMC0uMTQyLS4xNTdjLS4wMTYgMC0uMDQyLjAwOS0uMDM3LjAwNnptMi44MjIuNzk5YS4zLjMgMCAwIDAtLjA4LjAxNEwxNCA3Ljg1bC0uMDc2LjU2LjQ1NS0uMTU2YS42MzYuNjM2IDAgMCAxIC44MS44MDNsLTIuMTMgNi40NDktLjA1My4xMTdhLjY0LjY0IDAgMCAxLS43MzguMzUyLjY0LjY0IDAgMCAxLS40NzMtLjY1N2wuMTEtMS44MDhhLjYzOC42MzggMCAwIDEtLjk0OC0uNTk0bC4wNTctLjk3Ni0uNDU0LjE3NWEuNjQuNjQgMCAwIDEtLjg2My0uNTQzTDkuNDUzIDguNmwtMy4wNjItLjEyM2MtLjIzLS4wMS0uMzY0LjI1NS0uMjIzLjQ0bDYuMjkgOC4yM2EuMjcuMjcgMCAwIDAgLjQ2OC0uMDY5bDMuNjY4LTkuNjE5YS4yNzUuMjc1IDAgMCAwLS4yNi0uMzczIi8+PC9zdmc+Cg==\") center / contain no-repeat";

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
