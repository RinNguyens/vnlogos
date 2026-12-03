// XRP logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMyNWE3NjgiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTUuNTIgMi45NTVBMy41MiAzLjUyIDAgMCAwIDEuOTk2IDYuNDh2Mi41NThBMi4xMiAyLjEyIDAgMCAxIDAgMTEuMTU3bC4wMy41NjItLjAzLjU2MWEyLjEyIDIuMTIgMCAwIDEgMS45OTYgMi4xMjF2Mi45NDhhMy42OSAzLjY5IDAgMCAwIDMuNjggMy42OTZ2LTEuMTIzYTIuNTYgMi41NiAwIDAgMS0yLjU1Ny0yLjU1OHYtMi45NjNhMy4yNCAzLjI0IDAgMCAwLTEuNDItMi42ODIgMy4yNiAzLjI2IDAgMCAwIDEuNDItMi42ODJWNi40OEEyLjQxIDIuNDEgMCAwIDEgNS41MiA0LjA3OGguNDM3VjIuOTU1em0xMi41MzggMHYxLjEyM2guNDM3YTIuMzkgMi4zOSAwIDAgMSAyLjM4NiAyLjQwMXYyLjU1OGEzLjI2IDMuMjYgMCAwIDAgMS40MiAyLjY4MiAzLjI0IDMuMjQgMCAwIDAtMS40MiAyLjY4MnYyLjk2M2EyLjU2IDIuNTYgMCAwIDEtMi41NTcgMi41NTh2MS4xMjNhMy42OSAzLjY5IDAgMCAwIDMuNjgtMy42OTZWMTQuNEEyLjEyIDIuMTIgMCAwIDEgMjQgMTIuMjgxbC0uMDMtLjU2Mi4wMy0uNTYxYTIuMTIgMi4xMiAwIDAgMS0xLjk5Ni0yLjEydi0yLjU2YTMuNTIgMy41MiAwIDAgMC0zLjUwOS0zLjUyNHpNNi4yNTMgNy40NzhsMy40NzggMy4yNTlhMy4zOTMgMy4zOTMgMCAwIDAgNC41NTMgMGwzLjQ3OC0zLjI2aC0xLjY2OWwtMi42NSAyLjQ2NGEyLjEzMyAyLjEzMyAwIDAgMS0yLjg4NiAwTDcuOTIyIDcuNDc4em01LjYwNiA0Ljg4NGEzLjM2IDMuMzYgMCAwIDAtMi4xMjguODg2bC0zLjQ5MyAzLjI3NGgxLjY2OGwyLjY2Ny0yLjQ5NWEyLjEzMyAyLjEzMyAwIDAgMSAyLjg4NSAwbDIuNjUgMi40OTVoMS42N2wtMy40OTQtMy4yNzRhMy4zNiAzLjM2IDAgMCAwLTIuNDI1LS44ODYiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNS41MiAyLjk1NUEzLjUyIDMuNTIgMCAwIDAgMS45OTYgNi40OHYyLjU1OEEyLjEyIDIuMTIgMCAwIDEgMCAxMS4xNTdsLjAzLjU2Mi0uMDMuNTYxYTIuMTIgMi4xMiAwIDAgMSAxLjk5NiAyLjEyMXYyLjk0OGEzLjY5IDMuNjkgMCAwIDAgMy42OCAzLjY5NnYtMS4xMjNhMi41NiAyLjU2IDAgMCAxLTIuNTU3LTIuNTU4di0yLjk2M2EzLjI0IDMuMjQgMCAwIDAtMS40Mi0yLjY4MiAzLjI2IDMuMjYgMCAwIDAgMS40Mi0yLjY4MlY2LjQ4QTIuNDEgMi40MSAwIDAgMSA1LjUyIDQuMDc4aC40MzdWMi45NTV6bTEyLjUzOCAwdjEuMTIzaC40MzdhMi4zOSAyLjM5IDAgMCAxIDIuMzg2IDIuNDAxdjIuNTU4YTMuMjYgMy4yNiAwIDAgMCAxLjQyIDIuNjgyIDMuMjQgMy4yNCAwIDAgMC0xLjQyIDIuNjgydjIuOTYzYTIuNTYgMi41NiAwIDAgMS0yLjU1NyAyLjU1OHYxLjEyM2EzLjY5IDMuNjkgMCAwIDAgMy42OC0zLjY5NlYxNC40QTIuMTIgMi4xMiAwIDAgMSAyNCAxMi4yODFsLS4wMy0uNTYyLjAzLS41NjFhMi4xMiAyLjEyIDAgMCAxLTEuOTk2LTIuMTJ2LTIuNTZhMy41MiAzLjUyIDAgMCAwLTMuNTA5LTMuNTI0ek02LjI1MyA3LjQ3OGwzLjQ3OCAzLjI1OWEzLjM5MyAzLjM5MyAwIDAgMCA0LjU1MyAwbDMuNDc4LTMuMjZoLTEuNjY5bC0yLjY1IDIuNDY0YTIuMTMzIDIuMTMzIDAgMCAxLTIuODg2IDBMNy45MjIgNy40Nzh6bTUuNjA2IDQuODg0YTMuMzYgMy4zNiAwIDAgMC0yLjEyOC44ODZsLTMuNDkzIDMuMjc0aDEuNjY4bDIuNjY3LTIuNDk1YTIuMTMzIDIuMTMzIDAgMCAxIDIuODg1IDBsMi42NSAyLjQ5NWgxLjY3bC0zLjQ5NC0zLjI3NGEzLjM2IDMuMzYgMCAwIDAtMi40MjUtLjg4NiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type XrpLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** XRP, brand colour #25A768. */
export function XrpLogo({ size = 48, variant = "icon", color = "currentColor", alt = "XRP", style, ...props }: XrpLogoProps) {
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

export default XrpLogo;
