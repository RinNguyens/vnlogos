// Sentient logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjM2IDM1LjYyIDE3Ny43NSAxNzcuNzUiPjxwYXRoIGZpbGw9IiNmZDY5OGQiIGQ9Ik0yMTAuNTEgNzAuODVoLTIzLjZhOC44NyA4Ljg3IDAgMCAxLTguODctOC44NlYzOC4zN2EyLjk3IDIuOTcgMCAwIDAtMi43NS0yLjk3aC0yOS45NWEzIDMgMCAwIDAtMi43NSAyLjk3djI5LjQ5YTMgMyAwIDAgMCAyLjk4IDIuOTh2LjAxaDIzLjZjNC45IDAgOC44NyAzLjk3IDguODcgOC44N3YyMy42YTMgMyAwIDAgMCAyLjk5IDIuOTloMjkuNDhhMyAzIDAgMCAwIDIuOTktMi45OHYtMjkuNWEzIDMgMCAwIDAtMi45OS0yLjk4bS4wOSA3MC45MWgtMjkuNjVhMyAzIDAgMCAwLTIuOTEgMi45OHYyMy42MWMwIDQuOS0zLjk2IDguODctOC44NiA4Ljg3aC0yMy42MWEzIDMgMCAwIDAtMi45OCAyLjk4djI5LjVhMyAzIDAgMCAwIDIuOTggMi45OGgyOS40OWEzIDMgMCAwIDAgMi45OC0yLjk5di0yMy42YzAtNC45IDMuOTctOC44NyA4Ljg2LTguODdoMjMuNjFhMyAzIDAgMCAwIDIuOTktMi45OXYtMjkuNDljMC0xLjYyLTEuMy0yLjk0LTIuOS0yLjk4bS0xMDYuNDUgMzUuNDZoLTIzLjZhOC44NiA4Ljg2IDAgMCAxLTguODctOC44N3YtMjMuNmMwLTEuNjMtMS4zLTIuOTUtMi45MS0yLjk5SDM5LjEzYTMgMyAwIDAgMC0yLjkgMi45OHYyOS41YTMgMyAwIDAgMCAyLjk4IDIuOThoMjMuNmM0LjkgMCA4Ljg3IDMuOTcgOC44NyA4Ljg2djIzLjYxYTMgMyAwIDAgMCAyLjk4IDIuOTloMjkuNDlhMyAzIDAgMCAwIDIuOTgtMi45OVYxODAuMmEzIDMgMCAwIDAtMi45OC0yLjk4TTM5LjIgMTA2LjMxaDI5LjVhMyAzIDAgMCAwIDIuOTgtMi45OFY3OS43MmMwLTQuOSAzLjk3LTguODcgOC44Ni04Ljg3aDIzLjZhMyAzIDAgMCAwIDMtM1YzOC4zOGEzIDMgMCAwIDAtMi43Ni0yLjk3SDc0LjQzYTMgMyAwIDAgMC0yLjc1IDIuOTdWNjJjMCA0LjktMy45NyA4Ljg2LTguODcgOC44NmgtMjMuNmEzIDMgMCAwIDAtMi45OSAyLjk5djI5LjQ5YTMgMyAwIDAgMCAyLjk5IDIuOThtMTE1LjU3IDE3LjcyaC0yMS43NWE4LjE3IDguMTcgMCAwIDEtOC4xNi04LjE3Vjk0LjEyYTIuNzQgMi43NCAwIDAgMC0yLjU0LTIuNzRIOTQuNzVhMi43NCAyLjc0IDAgMCAwLTIuNTQgMi43NHYyNy4xNmEyLjc1IDIuNzUgMCAwIDAgMi43NSAyLjc1di4wMWgyMS43NGE4LjE2IDguMTYgMCAwIDEgOC4xNiA4LjE3djIxLjc0YTIuNzUgMi43NSAwIDAgMCAyLjc1IDIuNzRoMjcuMTZhMi43NSAyLjc1IDAgMCAwIDIuNzUtMi43NHYtMjcuMTZhMi43NCAyLjc0IDAgMCAwLTIuNzQtMi43NSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjM2IDM1LjYyIDE3Ny43NSAxNzcuNzUiPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTIxMC41MSA3MC44NWgtMjMuNmE4Ljg3IDguODcgMCAwIDEtOC44Ny04Ljg2VjM4LjM3YTIuOTcgMi45NyAwIDAgMC0yLjc1LTIuOTdoLTI5Ljk1YTMgMyAwIDAgMC0yLjc1IDIuOTd2MjkuNDlhMyAzIDAgMCAwIDIuOTggMi45OHYuMDFoMjMuNmM0LjkgMCA4Ljg3IDMuOTcgOC44NyA4Ljg3djIzLjZhMyAzIDAgMCAwIDIuOTkgMi45OWgyOS40OGEzIDMgMCAwIDAgMi45OS0yLjk4di0yOS41YTMgMyAwIDAgMC0yLjk5LTIuOThtLjA5IDcwLjkxaC0yOS42NWEzIDMgMCAwIDAtMi45MSAyLjk4djIzLjYxYzAgNC45LTMuOTYgOC44Ny04Ljg2IDguODdoLTIzLjYxYTMgMyAwIDAgMC0yLjk4IDIuOTh2MjkuNWEzIDMgMCAwIDAgMi45OCAyLjk4aDI5LjQ5YTMgMyAwIDAgMCAyLjk4LTIuOTl2LTIzLjZjMC00LjkgMy45Ny04Ljg3IDguODYtOC44N2gyMy42MWEzIDMgMCAwIDAgMi45OS0yLjk5di0yOS40OWMwLTEuNjItMS4zLTIuOTQtMi45LTIuOThtLTEwNi40NSAzNS40NmgtMjMuNmE4Ljg2IDguODYgMCAwIDEtOC44Ny04Ljg3di0yMy42YzAtMS42My0xLjMtMi45NS0yLjkxLTIuOTlIMzkuMTNhMyAzIDAgMCAwLTIuOSAyLjk4djI5LjVhMyAzIDAgMCAwIDIuOTggMi45OGgyMy42YzQuOSAwIDguODcgMy45NyA4Ljg3IDguODZ2MjMuNjFhMyAzIDAgMCAwIDIuOTggMi45OWgyOS40OWEzIDMgMCAwIDAgMi45OC0yLjk5VjE4MC4yYTMgMyAwIDAgMC0yLjk4LTIuOThNMzkuMiAxMDYuMzFoMjkuNWEzIDMgMCAwIDAgMi45OC0yLjk4Vjc5LjcyYzAtNC45IDMuOTctOC44NyA4Ljg2LTguODdoMjMuNmEzIDMgMCAwIDAgMy0zVjM4LjM4YTMgMyAwIDAgMC0yLjc2LTIuOTdINzQuNDNhMyAzIDAgMCAwLTIuNzUgMi45N1Y2MmMwIDQuOS0zLjk3IDguODYtOC44NyA4Ljg2aC0yMy42YTMgMyAwIDAgMC0yLjk5IDIuOTl2MjkuNDlhMyAzIDAgMCAwIDIuOTkgMi45OG0xMTUuNTcgMTcuNzJoLTIxLjc1YTguMTcgOC4xNyAwIDAgMS04LjE2LTguMTdWOTQuMTJhMi43NCAyLjc0IDAgMCAwLTIuNTQtMi43NEg5NC43NWEyLjc0IDIuNzQgMCAwIDAtMi41NCAyLjc0djI3LjE2YTIuNzUgMi43NSAwIDAgMCAyLjc1IDIuNzV2LjAxaDIxLjc0YTguMTYgOC4xNiAwIDAgMSA4LjE2IDguMTd2MjEuNzRhMi43NSAyLjc1IDAgMCAwIDIuNzUgMi43NGgyNy4xNmEyLjc1IDIuNzUgMCAwIDAgMi43NS0yLjc0di0yNy4xNmEyLjc0IDIuNzQgMCAwIDAtMi43NC0yLjc1Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type SentientLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Sentient, brand colour #FD698D. */
export function SentientLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Sentient", style, ...props }: SentientLogoProps) {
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

export default SentientLogo;
