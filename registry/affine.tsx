// AFFiNE logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxZTk2ZWIiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTExLjk5NSAxLjM3N2ExLjczIDEuNzMgMCAwIDAtMS40OTYuODYzQzkuMzIyIDQuMjk0IDEuMDg4IDE4LjUwMy4xMjcgMjAuMjM0Yy0uMzkuOTM3LjE1NCAyLjA0OCAxLjEzMSAyLjMyLjQwNi4xMDguODM0LjA1NCAxLjIwMy4wNjcgNS4zNzQuMDA1IDE0LjIzNC0uMDA2IDE5LjYyNCAwYTIuNCAyLjQgMCAwIDAgLjY1OC0uMDY2IDEuNzUgMS43NSAwIDAgMCAxLjI1Ni0xLjYwNiAxLjggMS44IDAgMCAwLS4xMjUtLjcxM2MtLjExMS0uMjQxLS4xOTUtLjM2Ny0uMjg3LS41MzFsLS41NDUtLjk0M0wxNC4zMiAzLjY1NmwtLjU0NS0uOTQzLS4yNzMtLjQ3M2ExLjkgMS45IDAgMCAwLS40OC0uNTM1IDEuNyAxLjcgMCAwIDAtMS4wMjgtLjMyOFptLjAwNiAxLjNjLjE0NyAwIC4yOTMuMDc0LjM3NS4yMTUuMTY1LjI3Ny42NDggMS4xMzkuODE2IDEuNDE2IDEuODMxIDMuMTc0IDQuMTE1IDcuMTMgNi4zMDUgMTAuOTIyTDEwLjM1OCA1LjA5Yy4zMy0uNTcgMS4xMjYtMS45NTIgMS4yNjgtMi4xOThWMi44OUEuNDMuNDMgMCAwIDEgMTIgMi42NzdNOS43ODggNi4xNDRsNy41NTUgNy44NDYtLjA1Ny0uMDI1LTgtNS40NDJhMTQgMTQgMCAwIDEgLjM1LTEuODU1ek04LjM3IDguNTM1IDQuMjIgMjEuMzJIMi40NmMtLjExIDAtLjY4Mi4wMDQtLjc1Ny0uMDA0LS4yOC0uMDA1LS40NzgtLjMzLS4zNzEtLjU4OC42NC0xLjEyIDQuMTc4LTcuMjQzIDcuMDM3LTEyLjE5M1ptLjg0NCAxLjIwNSA1LjU3NCAzLjQzMi01LjUwNC0yLjI3OGE5IDkgMCAwIDEtLjA3LTEuMTU0bS0uODYgMS4zNzctLjY5NyA5LjQ2NWMtLjcyLjMwMy0xLjQ3My41MzctMi4yNC43MjV6bTEuMTUyLjkwOCAzLjU1MyAxLjIyNUg5Ljk3M2E3IDcgMCAwIDEtLjMzLS43NzNxLS4wNzUtLjIyNS0uMTM3LS40NTJtLS41NTIuODUyLjA0OS4xMy44MzQgNi4zMzlhOSA5IDAgMCAxLTEuMDg4LjcwN3ptMS44NjUgMS4xNjhoMi4zNjVjLjE4IDAgLjI5My4xOTMuMjAzLjM1bC0xLjE4MyAyLjA0OGEuMjMzLjIzMyAwIDAgMS0uNDA1IDBoLS4wMDJsLTEuMTgxLTIuMDQ5YS4yMzMuMjMzIDAgMCAxIC4yMDMtLjM1em0zLjY3OC4wMTZhNyA3IDAgMCAxIC44MzIuMSA4IDggMCAwIDEgLjQ2My4xMDlsLTIuODQyIDIuNDY2em0yLjM4LjU4YTkgOSAwIDAgMSAxLjA1Ny41MjdsLTUuODc5IDMuMTc0em0tNi44ODguMjU3IDEuNTQzIDIuNjcyYTcgNyAwIDAgMS0uNTA0LjY3IDggOCAwIDAgMS0uMzIyLjM0NnptOC45NjUuOTQ2Yy4yNzQuMjAzLjUzOC40MjIuNzk3LjY0OGwuOTg2IDEuMDI0LTEwLjcwOSAyLjY1Mi4wNTktLjA0MXptMi40NDcgMi42ODUgMS4xOTQgMi4wNjVjLjA2LjEuMDUxLjEwNC4wNzQuMTM2YS40NC40NCAwIDAgMS0uMjguNTc1Yy0uMDMuMDAxLS4wNTcuMDE0LS4wOTEuMDEyLS4wMDYuMDA1LS4xMy4wMDMtLjIxMy4wMDNIOC4yOTV6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMS4zOGExLjcgMS43IDAgMCAwLTEuNS44NkM5LjMyIDQuMjkgMS4wOSAxOC41LjEzIDIwLjI0Yy0uNC45My4xNSAyLjA0IDEuMTMgMi4zMS40LjExLjgzLjA2IDEuMi4wN0gyMi4xYTIgMiAwIDAgMCAuNjUtLjA2QTEuNzUgMS43NSAwIDAgMCAyNCAyMC45NWEyIDIgMCAwIDAtLjEzLS43MWMtLjEtLjI0LS4yLS4zNy0uMjgtLjUzbC0uNTUtLjk1LTguNzItMTUuMS0uNTUtLjk1LS4yNy0uNDdhMiAyIDAgMCAwLS40OC0uNTNBMS43IDEuNyAwIDAgMCAxMiAxLjM4bTAgMS4zcS4yNCAwIC4zOC4yMWwuODEgMS40MiA2LjMgMTAuOTItOS4xMy0xMC4xNCAxLjI3LTIuMmEuNC40IDAgMCAxIC4zNy0uMjFNOS43OSA2LjE0IDE3LjM0IDE0bC0uMDUtLjAyLTgtNS40NWExNCAxNCAwIDAgMSAuMzUtMS44NXptLTEuNDIgMi40TDQuMjIgMjEuMzJIMS43Yy0uMjggMC0uNDgtLjMzLS4zNy0uNnptLjg0IDEuMiA1LjU4IDMuNDMtNS41LTIuMjhhOSA5IDAgMCAxLS4wOC0xLjE1bS0uODYgMS4zOC0uNyA5LjQ2cS0xLjA4LjQ1LTIuMjMuNzN6bTEuMTYuOSAzLjU1IDEuMjNIOS45N2E3IDcgMCAwIDEtLjMzLS43N3ptLS41Ni44Nkw5IDEzbC44NCA2LjM0YTkgOSAwIDAgMS0xLjEuN3ptMS44NyAxLjE2aDIuMzZjLjE4IDAgLjMuMi4yLjM2bC0xLjE4IDIuMDRhLjIzLjIzIDAgMCAxLS40IDBsLTEuMTgtMi4wNWEuMjMuMjMgMCAwIDEgLjItLjM1bTMuNjguMDJhNyA3IDAgMCAxIC44My4xbC40Ni4xMS0yLjg0IDIuNDd6bTIuMzguNThhOSA5IDAgMCAxIDEuMDUuNTNsLTUuODggMy4xN3ptLTYuOS4yNiAxLjU1IDIuNjdhNyA3IDAgMCAxLS41LjY3bC0uMzIuMzV6bTguOTcuOTRxLjQxLjMxLjguNjVsLjk5IDEuMDMtMTAuNzEgMi42NS4wNi0uMDR6bTIuNDUgMi42OSAxLjIgMi4wNi4wNy4xNGEuNDQuNDQgMCAwIDEtLjI4LjU3bC0uMS4wMmgtMTR6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type AffineLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** AFFiNE, brand colour #1E96EB. */
export function AffineLogo({ size = 48, variant = "icon", color = "currentColor", alt = "AFFiNE", style, ...props }: AffineLogoProps) {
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

export default AffineLogo;
