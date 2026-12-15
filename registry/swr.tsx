// SWR logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTAgMTIuMTlhMi42NiAyLjY2IDAgMCAwIDIuNjUgMi42NEEyLjY2IDIuNjYgMCAwIDAgNS4zIDEyLjJ2LS4zOGExLjEgMS4xIDAgMCAxIDEuMDktMS4wOGMuMzIgMCAuNjMuMTQuODQuNGgxLjcxQTIuNjYgMi42NiAwIDAgMCA2LjQgOS4xNmEyLjY2IDIuNjYgMCAwIDAtMi42NSAyLjY0di4zOGMwIC42LS41IDEuMDktMS4xIDEuMDlhMS4xIDEuMSAwIDAgMS0xLjA4LTEuMS4zLjMgMCAwIDAtLjMxLS4zSC4zYS4zLjMgMCAwIDAtLjMxLjNtMTAuMTMgMi42NWEyLjY2IDIuNjYgMCAwIDEtMi41NS0xLjk2aDEuN2ExLjA5IDEuMDkgMCAwIDAgMS45NC0uNjh2LS4zOGEyLjY2IDIuNjYgMCAwIDEgMi42NS0yLjY0IDIuNjUgMi42NSAwIDAgMSAyLjY1IDIuNTl2LjQzYTEuMSAxLjEgMCAwIDAgMS4xIDEuMDhjLjMyIDAgLjYzLS4xNC44NC0uNGgxLjcxYTIuNjYgMi42NiAwIDAgMS0yLjU2IDEuOTYgMi42NiAyLjY2IDAgMCAxLTIuNjQtMi42NGwtLjAxLS40YTEuMSAxLjEgMCAwIDAtMS4xLTEuMDcgMS4xIDEuMSAwIDAgMC0xLjA4IDEuMXYuMzdhMi42NiAyLjY2IDAgMCAxLTIuNjUgMi42NG0xMC4zOC0zLjdhMS4wOSAxLjA5IDAgMCAxIDEuOTMuNjhjMCAuMTcuMTQuMzIuMzEuMzJoLjk0YS4zLjMgMCAwIDAgLjMxLS4zMiAyLjY2IDIuNjYgMCAwIDAtMi42NS0yLjY0IDIuNjYgMi42NiAwIDAgMC0yLjU2IDEuOTZ6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTAgMTIuMTg3YTIuNjYgMi42NiAwIDAgMCAyLjY0OCAyLjY0NyAyLjY2IDIuNjYgMCAwIDAgMi42NDctMi42NDZ2LS4zNzZhMS4wOTcgMS4wOTcgMCAwIDEgMS4wOTItMS4wODZjLjMyNiAwIC42MzYuMTQ3Ljg0NC4zOTloMS43MTJhMi42NiAyLjY2IDAgMCAwLTIuNTU4LTEuOTU5IDIuNjY0IDIuNjY0IDAgMCAwLTIuNjQ3IDIuNjQ3di4zNzRjMCAuNTk4LS40OTMgMS4wOS0xLjA5MSAxLjA5YTEuMDk2IDEuMDk2IDAgMCAxLTEuMDktMS4wOS4zMTQuMzE0IDAgMCAwLS4zMTItLjMxMkguMzExYS4zMTMuMzEzIDAgMCAwLS4zMTEuMzEybTEwLjEzMSAyLjY0N2EyLjY2NCAyLjY2NCAwIDAgMS0yLjU1NS0xLjk2aDEuNzFhMS4wODggMS4wODggMCAwIDAgMS45MzUtLjY4M3YtLjM3OWEyLjY2MyAyLjY2MyAwIDAgMSAyLjY0OC0yLjY0NiAyLjY1IDIuNjUgMCAwIDEgMi42NDcgMi41OTFsLjAwOC40M2ExLjA5NyAxLjA5NyAwIDAgMCAxLjA5MiAxLjA4NmMuMzI2IDAgLjYzNi0uMTQ2Ljg0My0uMzk5aDEuNzEyYTIuNjYgMi42NiAwIDAgMS0yLjU1NiAxLjk2IDIuNjYgMi42NiAwIDAgMS0yLjY0OC0yLjY0NmwtLjAwOC0uMzg5di0uMDE3YTEuMDk2IDEuMDk2IDAgMCAwLTEuMDktMS4wNTkgMS4wOTYgMS4wOTYgMCAwIDAtMS4wOSAxLjA5di4zNzRhMi42NjMgMi42NjMgMCAwIDEtMi42NDggMi42NDdtMTAuMzc2LTMuNzA4YTEuMDkgMS4wOSAwIDAgMSAxLjkzNi42ODN2LjAwNGMwIC4xNzEuMTQuMzEyLjMxMS4zMTJoLjkzNWEuMzEzLjMxMyAwIDAgMCAuMzExLS4zMTIgMi42NjMgMi42NjMgMCAwIDAtMi42NDgtMi42NDcgMi42NiAyLjY2IDAgMCAwLTIuNTU3IDEuOTZ6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCAxMi4xOWEyLjY2IDIuNjYgMCAwIDAgMi42NSAyLjY0QTIuNjYgMi42NiAwIDAgMCA1LjMgMTIuMnYtLjM4YTEuMSAxLjEgMCAwIDEgMS4wOS0xLjA4Yy4zMiAwIC42My4xNC44NC40aDEuNzFBMi42NiAyLjY2IDAgMCAwIDYuNCA5LjE2YTIuNjYgMi42NiAwIDAgMC0yLjY1IDIuNjR2LjM4YzAgLjYtLjUgMS4wOS0xLjEgMS4wOWExLjEgMS4xIDAgMCAxLTEuMDgtMS4xLjMuMyAwIDAgMC0uMzEtLjNILjNhLjMuMyAwIDAgMC0uMzEuM20xMC4xMyAyLjY1YTIuNjYgMi42NiAwIDAgMS0yLjU1LTEuOTZoMS43YTEuMDkgMS4wOSAwIDAgMCAxLjk0LS42OHYtLjM4YTIuNjYgMi42NiAwIDAgMSAyLjY1LTIuNjQgMi42NSAyLjY1IDAgMCAxIDIuNjUgMi41OXYuNDNhMS4xIDEuMSAwIDAgMCAxLjEgMS4wOGMuMzIgMCAuNjMtLjE0Ljg0LS40aDEuNzFhMi42NiAyLjY2IDAgMCAxLTIuNTYgMS45NiAyLjY2IDIuNjYgMCAwIDEtMi42NC0yLjY0bC0uMDEtLjRhMS4xIDEuMSAwIDAgMC0xLjEtMS4wNyAxLjEgMS4xIDAgMCAwLTEuMDggMS4xdi4zN2EyLjY2IDIuNjYgMCAwIDEtMi42NSAyLjY0bTEwLjM4LTMuN2ExLjA5IDEuMDkgMCAwIDEgMS45My42OGMwIC4xNy4xNC4zMi4zMS4zMmguOTRhLjMuMyAwIDAgMCAuMzEtLjMyIDIuNjYgMi42NiAwIDAgMC0yLjY1LTIuNjQgMi42NiAyLjY2IDAgMCAwLTIuNTYgMS45NnoiLz48L3N2Zz4K\") center / contain no-repeat";

export type SwrLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** SWR, brand colour #000000. */
export function SwrLogo({ size = 48, variant = "icon", color = "currentColor", alt = "SWR", style, ...props }: SwrLogoProps) {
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

export default SwrLogo;
