// Pop!_OS logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM0OGI5YzciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDBhMTIgMTIgMCAxIDAgMCAyNCAxMiAxMiAwIDAgMCAwLTI0TTkuNjQgMi45MmMxLjEtLjAzIDEuNTUuMjMgMi4xOC42M2E0LjUgNC41IDAgMCAxIDEuOSAyLjc3IDQgNCAwIDAgMS0uMTIgMi42NnYuMDVhNS4zIDUuMyAwIDAgMS0zLjA1IDIuODRsMS4yMiAzLjE4Yy4yMy41OC40MyAxLjE5LjI1IDEuNzUtLjE3LjU1LS45OC43My0xLjU3LjEyLTEuMTEtMS4xOS00Ljg3LTguNy01LjE1LTkuMjZzLS41OC0xLjAxLS41OC0xLjU3Yy4wMi0uODQgMS4zMi0xLjcgMS45NS0yLjEzYTYgNiAwIDAgMSAyLjk3LTEuMDRtLTEgMi4zYy0uNzkuMDMtLjM1IDEuNjgtLjIgMi4xNC4xOS41LjY3IDEuNTcgMS4yIDIuMXEuMTkuMi40LjI2Yy4xNi4wMi40Ni0uMTMuNi0uMzNhMSAxIDAgMCAwIC4xNC0uNTYgMyAzIDAgMCAwLS4wNS0xLjIyQTQgNCAwIDAgMCA5LjQgNS41NmMtLjEzLS4xLS4yOC0uMjMtLjQ2LS4yOGExIDEgMCAwIDAtLjI5LS4wNW04LjQyIDIuMDNhMi4zIDIuMyAwIDAgMSAxLjU5LjYzYy4zLjI4LjMzLjU4LjIzLjk3LS4xLjM4LS40NiAxLjE5LS43NCAxLjc3bC0uNzEgMS4zNWMtMS4zNyAyLjQzLTEuNjUgMi42OC0yLjAzIDIuNTMtLjQ2LS4xOC0uMy0yLjYxLjEzLTUuNTguMTItLjgxLjMzLTEuMjIuNTUtMS40Mi4xOC0uMTUuNi0uMjUuOTgtLjI1bS0xLjg2IDguMzNjLjU1IDAgLjc5LjcuNjYgMS4yM2ExIDEgMCAwIDEtLjM4LjU2Yy0uMi4xMy0uNjkuMTMtLjk3LS4xcy0uMzMtLjYxLS4yNS0uOTJjLjA3LS4zLjMzLS42My42OC0uNzN6bS04LjYgMi44aDEwLjhjLjUyIDAgLjk0LjQyLjk0Ljk0di4wOGMwIC41Mi0uNDIuOTQtLjk0Ljk0SDYuNmEuOTQuOTQgMCAwIDEtLjk0LS45NHYtLjA4YzAtLjUyLjQxLS45NC45My0uOTQiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMGExMiAxMiAwIDEgMCAwIDI0IDEyIDEyIDAgMCAwIDAtMjRNOS42NCAyLjkyYzEuMS0uMDMgMS41NS4yMyAyLjE4LjYzYTQuNSA0LjUgMCAwIDEgMS45IDIuNzcgNCA0IDAgMCAxLS4xMiAyLjY2di4wNWE1LjMgNS4zIDAgMCAxLTMuMDUgMi44NGwxLjIyIDMuMThjLjIzLjU4LjQzIDEuMTkuMjUgMS43NS0uMTcuNTUtLjk4LjczLTEuNTcuMTItMS4xMS0xLjE5LTQuODctOC43LTUuMTUtOS4yNnMtLjU4LTEuMDEtLjU4LTEuNTdjLjAyLS44NCAxLjMyLTEuNyAxLjk1LTIuMTNhNiA2IDAgMCAxIDIuOTctMS4wNG0tMSAyLjNjLS43OS4wMy0uMzUgMS42OC0uMiAyLjE0LjE5LjUuNjcgMS41NyAxLjIgMi4xcS4xOS4yLjQuMjZjLjE2LjAyLjQ2LS4xMy42LS4zM2ExIDEgMCAwIDAgLjE0LS41NiAzIDMgMCAwIDAtLjA1LTEuMjJBNCA0IDAgMCAwIDkuNCA1LjU2Yy0uMTMtLjEtLjI4LS4yMy0uNDYtLjI4YTEgMSAwIDAgMC0uMjktLjA1bTguNDIgMi4wM2EyLjMgMi4zIDAgMCAxIDEuNTkuNjNjLjMuMjguMzMuNTguMjMuOTctLjEuMzgtLjQ2IDEuMTktLjc0IDEuNzdsLS43MSAxLjM1Yy0xLjM3IDIuNDMtMS42NSAyLjY4LTIuMDMgMi41My0uNDYtLjE4LS4zLTIuNjEuMTMtNS41OC4xMi0uODEuMzMtMS4yMi41NS0xLjQyLjE4LS4xNS42LS4yNS45OC0uMjVtLTEuODYgOC4zM2MuNTUgMCAuNzkuNy42NiAxLjIzYTEgMSAwIDAgMS0uMzguNTZjLS4yLjEzLS42OS4xMy0uOTctLjFzLS4zMy0uNjEtLjI1LS45MmMuMDctLjMuMzMtLjYzLjY4LS43M3ptLTguNiAyLjhoMTAuOGMuNTIgMCAuOTQuNDIuOTQuOTR2LjA4YzAgLjUyLS40Mi45NC0uOTQuOTRINi42YS45NC45NCAwIDAgMS0uOTQtLjk0di0uMDhjMC0uNTIuNDEtLjk0LjkzLS45NCIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type PopOsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Pop!_OS, brand colour #48B9C7. */
export function PopOsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Pop!_OS", style, ...props }: PopOsLogoProps) {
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

export default PopOsLogo;
