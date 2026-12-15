// Evernote logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMGE4MmQiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTguMjIgNS40YzAgLjIzLS4wMi42My0uMjUuODktLjI2LjI0LS42Ni4yNi0uOS4yNkg0LjU2Yy0uNzMgMC0xLjE2IDAtMS40Ni4wNC0uMTYuMDItLjM1LjEtLjQ1LjE0cS0uMDUuMDItLjAyLS4wMkw4LjM4LjhxLjA0LS4wNC4wMi4wMmMtLjA0LjEtLjEyLjMtLjE0LjQ1LS4wNC4zLS4wNC43NC0uMDQgMS40OHptNS4zNSAxNy44NmEzIDMgMCAwIDEtMS4xNi0xLjM3IDMgMyAwIDAgMS0uMjItMS4xIDMgMyAwIDAgMSAzLTNjLjUgMCAuODkuNC44OS45YS45LjkgMCAwIDEtLjQ2Ljc3cS0uMTYuMDktLjMzLjEyYy0uMS4wMi0uNDguMDYtLjY1LjIyYTEgMSAwIDAgMC0uMzYuN3EuMDEuNDYuMzIuNzdjLjM1LjM2LjgzLjU2IDEuMzQuNTZhMi40NCAyLjQ0IDAgMCAwIDIuNDMtMi40NSAzLjEgMy4xIDAgMCAwLTEuODgtMi43NmMtLjE2LS4wOC0uNDEtLjE0LS42NS0uMmwtLjYtLjFjLS44Mi0uMS0yLjktLjc2LTMuMDMtMi42IDAgMC0uNjEgMi43OC0xLjg0IDMuNTNxLS4xNy4xLS40NS4xNmwtLjQzLjA2Yy0yIC4xMi00LjExLS41Mi01LjU3LTIuMDMgMCAwLS45OS0uODEtMS41LTMuMS0uMTItLjU2LS4zNS0xLjU2LS41LTIuNDlsLS4xLS44NGMwLS45Ny42LTEuNjMgMS4zNS0xLjczSDcuMmMuNjkgMCAxLjA4LS4xOCAxLjM0LS40Mi4zMy0uMzEuNDEtLjc3LjQxLTEuM3YtNC4yQzkuMDUuNjEgOS43IDAgMTAuNjcgMGguNDdxLjMyIDAgLjY1LjA0Yy4xNi4wMi4zLjA2LjU0LjEyIDEuMi4zIDEuNDYgMS41MyAxLjQ2IDEuNTNsMy40MS42YzEuMDkuMiAzLjc3LjM4IDQuMjggMy4xIDEuMiA2LjQ5LjQ4IDEyLjc4LjQyIDEyLjc4QzIxLjA1IDI0LjMgMTYgMjQgMTYgMjRhNCA0IDAgMCAxLTIuNDMtLjc0bTQuNTQtMTMuMDNjLS42NS0uMDYtMS4yLjItMS40LjdxLS4wNy4xNy0uMDYuMjdjMCAuMS4wNi4wOC4xLjFxLjM1LjE2IDEuMi4yNC44NS4xIDEuMjIuMDYuMDYgMCAuMTItLjA4LjA0LS4xMS4wMi0uMjhjLS4wNi0uNTMtLjU1LS45My0xLjItMS4wMSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNOC4yMiA1LjRjMCAuMjMtLjAyLjYzLS4yNS44OS0uMjYuMjQtLjY2LjI2LS45LjI2SDQuNTZjLS43MyAwLTEuMTYgMC0xLjQ2LjA0LS4xNi4wMi0uMzUuMS0uNDUuMTRxLS4wNS4wMi0uMDItLjAyTDguMzguOHEuMDQtLjA0LjAyLjAyYy0uMDQuMS0uMTIuMy0uMTQuNDUtLjA0LjMtLjA0Ljc0LS4wNCAxLjQ4em01LjM1IDE3Ljg2YTMgMyAwIDAgMS0xLjE2LTEuMzcgMyAzIDAgMCAxLS4yMi0xLjEgMyAzIDAgMCAxIDMtM2MuNSAwIC44OS40Ljg5LjlhLjkuOSAwIDAgMS0uNDYuNzdxLS4xNi4wOS0uMzMuMTJjLS4xLjAyLS40OC4wNi0uNjUuMjJhMSAxIDAgMCAwLS4zNi43cS4wMS40Ni4zMi43N2MuMzUuMzYuODMuNTYgMS4zNC41NmEyLjQ0IDIuNDQgMCAwIDAgMi40My0yLjQ1IDMuMSAzLjEgMCAwIDAtMS44OC0yLjc2Yy0uMTYtLjA4LS40MS0uMTQtLjY1LS4ybC0uNi0uMWMtLjgyLS4xLTIuOS0uNzYtMy4wMy0yLjYgMCAwLS42MSAyLjc4LTEuODQgMy41M3EtLjE3LjEtLjQ1LjE2bC0uNDMuMDZjLTIgLjEyLTQuMTEtLjUyLTUuNTctMi4wMyAwIDAtLjk5LS44MS0xLjUtMy4xLS4xMi0uNTYtLjM1LTEuNTYtLjUtMi40OWwtLjEtLjg0YzAtLjk3LjYtMS42MyAxLjM1LTEuNzNINy4yYy42OSAwIDEuMDgtLjE4IDEuMzQtLjQyLjMzLS4zMS40MS0uNzcuNDEtMS4zdi00LjJDOS4wNS42MSA5LjcgMCAxMC42NyAwaC40N3EuMzIgMCAuNjUuMDRjLjE2LjAyLjMuMDYuNTQuMTIgMS4yLjMgMS40NiAxLjUzIDEuNDYgMS41M2wzLjQxLjZjMS4wOS4yIDMuNzcuMzggNC4yOCAzLjEgMS4yIDYuNDkuNDggMTIuNzguNDIgMTIuNzhDMjEuMDUgMjQuMyAxNiAyNCAxNiAyNGE0IDQgMCAwIDEtMi40My0uNzRtNC41NC0xMy4wM2MtLjY1LS4wNi0xLjIuMi0xLjQuN3EtLjA3LjE3LS4wNi4yN2MwIC4xLjA2LjA4LjEuMXEuMzUuMTYgMS4yLjI0Ljg1LjEgMS4yMi4wNi4wNiAwIC4xMi0uMDguMDQtLjExLjAyLS4yOGMtLjA2LS41My0uNTUtLjkzLTEuMi0xLjAxIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type EvernoteLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Evernote, brand colour #00A82D. */
export function EvernoteLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Evernote", style, ...props }: EvernoteLogoProps) {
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

export default EvernoteLogo;
