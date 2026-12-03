// SWR logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTAgMTIuMTg3YTIuNjYgMi42NiAwIDAgMCAyLjY0OCAyLjY0NyAyLjY2IDIuNjYgMCAwIDAgMi42NDctMi42NDZ2LS4zNzZhMS4wOTcgMS4wOTcgMCAwIDEgMS4wOTItMS4wODZjLjMyNiAwIC42MzYuMTQ3Ljg0NC4zOTloMS43MTJhMi42NiAyLjY2IDAgMCAwLTIuNTU4LTEuOTU5IDIuNjY0IDIuNjY0IDAgMCAwLTIuNjQ3IDIuNjQ3di4zNzRjMCAuNTk4LS40OTMgMS4wOS0xLjA5MSAxLjA5YTEuMDk2IDEuMDk2IDAgMCAxLTEuMDktMS4wOS4zMTQuMzE0IDAgMCAwLS4zMTItLjMxMkguMzExYS4zMTMuMzEzIDAgMCAwLS4zMTEuMzEybTEwLjEzMSAyLjY0N2EyLjY2NCAyLjY2NCAwIDAgMS0yLjU1NS0xLjk2aDEuNzFhMS4wODggMS4wODggMCAwIDAgMS45MzUtLjY4M3YtLjM3OWEyLjY2MyAyLjY2MyAwIDAgMSAyLjY0OC0yLjY0NiAyLjY1IDIuNjUgMCAwIDEgMi42NDcgMi41OTFsLjAwOC40M2ExLjA5NyAxLjA5NyAwIDAgMCAxLjA5MiAxLjA4NmMuMzI2IDAgLjYzNi0uMTQ2Ljg0My0uMzk5aDEuNzEyYTIuNjYgMi42NiAwIDAgMS0yLjU1NiAxLjk2IDIuNjYgMi42NiAwIDAgMS0yLjY0OC0yLjY0NmwtLjAwOC0uMzg5di0uMDE3YTEuMDk2IDEuMDk2IDAgMCAwLTEuMDktMS4wNTkgMS4wOTYgMS4wOTYgMCAwIDAtMS4wOSAxLjA5di4zNzRhMi42NjMgMi42NjMgMCAwIDEtMi42NDggMi42NDdtMTAuMzc2LTMuNzA4YTEuMDkgMS4wOSAwIDAgMSAxLjkzNi42ODN2LjAwNGMwIC4xNzEuMTQuMzEyLjMxMS4zMTJoLjkzNWEuMzEzLjMxMyAwIDAgMCAuMzExLS4zMTIgMi42NjMgMi42NjMgMCAwIDAtMi42NDgtMi42NDcgMi42NiAyLjY2IDAgMCAwLTIuNTU3IDEuOTZ6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTAgMTIuMTg3YTIuNjYgMi42NiAwIDAgMCAyLjY0OCAyLjY0NyAyLjY2IDIuNjYgMCAwIDAgMi42NDctMi42NDZ2LS4zNzZhMS4wOTcgMS4wOTcgMCAwIDEgMS4wOTItMS4wODZjLjMyNiAwIC42MzYuMTQ3Ljg0NC4zOTloMS43MTJhMi42NiAyLjY2IDAgMCAwLTIuNTU4LTEuOTU5IDIuNjY0IDIuNjY0IDAgMCAwLTIuNjQ3IDIuNjQ3di4zNzRjMCAuNTk4LS40OTMgMS4wOS0xLjA5MSAxLjA5YTEuMDk2IDEuMDk2IDAgMCAxLTEuMDktMS4wOS4zMTQuMzE0IDAgMCAwLS4zMTItLjMxMkguMzExYS4zMTMuMzEzIDAgMCAwLS4zMTEuMzEybTEwLjEzMSAyLjY0N2EyLjY2NCAyLjY2NCAwIDAgMS0yLjU1NS0xLjk2aDEuNzFhMS4wODggMS4wODggMCAwIDAgMS45MzUtLjY4M3YtLjM3OWEyLjY2MyAyLjY2MyAwIDAgMSAyLjY0OC0yLjY0NiAyLjY1IDIuNjUgMCAwIDEgMi42NDcgMi41OTFsLjAwOC40M2ExLjA5NyAxLjA5NyAwIDAgMCAxLjA5MiAxLjA4NmMuMzI2IDAgLjYzNi0uMTQ2Ljg0My0uMzk5aDEuNzEyYTIuNjYgMi42NiAwIDAgMS0yLjU1NiAxLjk2IDIuNjYgMi42NiAwIDAgMS0yLjY0OC0yLjY0NmwtLjAwOC0uMzg5di0uMDE3YTEuMDk2IDEuMDk2IDAgMCAwLTEuMDktMS4wNTkgMS4wOTYgMS4wOTYgMCAwIDAtMS4wOSAxLjA5di4zNzRhMi42NjMgMi42NjMgMCAwIDEtMi42NDggMi42NDdtMTAuMzc2LTMuNzA4YTEuMDkgMS4wOSAwIDAgMSAxLjkzNi42ODN2LjAwNGMwIC4xNzEuMTQuMzEyLjMxMS4zMTJoLjkzNWEuMzEzLjMxMyAwIDAgMCAuMzExLS4zMTIgMi42NjMgMi42NjMgMCAwIDAtMi42NDgtMi42NDcgMi42NiAyLjY2IDAgMCAwLTIuNTU3IDEuOTZ6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCAxMi4xODdhMi42NiAyLjY2IDAgMCAwIDIuNjQ4IDIuNjQ3IDIuNjYgMi42NiAwIDAgMCAyLjY0Ny0yLjY0NnYtLjM3NmExLjA5NyAxLjA5NyAwIDAgMSAxLjA5Mi0xLjA4NmMuMzI2IDAgLjYzNi4xNDcuODQ0LjM5OWgxLjcxMmEyLjY2IDIuNjYgMCAwIDAtMi41NTgtMS45NTkgMi42NjQgMi42NjQgMCAwIDAtMi42NDcgMi42NDd2LjM3NGMwIC41OTgtLjQ5MyAxLjA5LTEuMDkxIDEuMDlhMS4wOTYgMS4wOTYgMCAwIDEtMS4wOS0xLjA5LjMxNC4zMTQgMCAwIDAtLjMxMi0uMzEySC4zMTFhLjMxMy4zMTMgMCAwIDAtLjMxMS4zMTJtMTAuMTMxIDIuNjQ3YTIuNjY0IDIuNjY0IDAgMCAxLTIuNTU1LTEuOTZoMS43MWExLjA4OCAxLjA4OCAwIDAgMCAxLjkzNS0uNjgzdi0uMzc5YTIuNjYzIDIuNjYzIDAgMCAxIDIuNjQ4LTIuNjQ2IDIuNjUgMi42NSAwIDAgMSAyLjY0NyAyLjU5MWwuMDA4LjQzYTEuMDk3IDEuMDk3IDAgMCAwIDEuMDkyIDEuMDg2Yy4zMjYgMCAuNjM2LS4xNDYuODQzLS4zOTloMS43MTJhMi42NiAyLjY2IDAgMCAxLTIuNTU2IDEuOTYgMi42NiAyLjY2IDAgMCAxLTIuNjQ4LTIuNjQ2bC0uMDA4LS4zODl2LS4wMTdhMS4wOTYgMS4wOTYgMCAwIDAtMS4wOS0xLjA1OSAxLjA5NiAxLjA5NiAwIDAgMC0xLjA5IDEuMDl2LjM3NGEyLjY2MyAyLjY2MyAwIDAgMS0yLjY0OCAyLjY0N20xMC4zNzYtMy43MDhhMS4wOSAxLjA5IDAgMCAxIDEuOTM2LjY4M3YuMDA0YzAgLjE3MS4xNC4zMTIuMzExLjMxMmguOTM1YS4zMTMuMzEzIDAgMCAwIC4zMTEtLjMxMiAyLjY2MyAyLjY2MyAwIDAgMC0yLjY0OC0yLjY0NyAyLjY2IDIuNjYgMCAwIDAtMi41NTcgMS45NnoiLz48L3N2Zz4K\") center / contain no-repeat";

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
