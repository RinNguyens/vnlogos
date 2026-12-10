// LM Studio logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE0LjAyNSAwYzMuNDkyIDAgNS4yMzcgMCA2LjU3MS42OGE2LjI0IDYuMjQgMCAwIDEgMi43MjUgMi43MjRDMjQgNC43MzggMjQgNi40ODQgMjQgOS45NzV2NC4wNWMwIDMuNDkyIDAgNS4yMzctLjY4IDYuNTcxYTYuMjQgNi4yNCAwIDAgMS0yLjcyNCAyLjcyNWMtMS4zMzQuNjc5LTMuMDguNjc5LTYuNTcxLjY3OWgtNC4wNWMtMy40OTIgMC01LjIzNyAwLTYuNTcxLS42OEE2LjI0IDYuMjQgMCAwIDEgLjY4IDIwLjU5N0MwIDE5LjI2MiAwIDE3LjUxNiAwIDE0LjAyNXYtNC4wNWMwLTMuNDkyIDAtNS4yMzcuNjgtNi41NzFBNi4yMyA2LjIzIDAgMCAxIDMuNDA0LjY4QzQuNzM4IDAgNi40ODQgMCA5Ljk3NSAwek03LjY4OCAxNi4zMTNhMS4zMTMgMS4zMTMgMCAwIDAgMCAyLjYyNWgxMS42MjVhMS4zMTMgMS4zMTMgMCAwIDAgMC0yLjYyNXptLTMtMy43NWExLjMxMyAxLjMxMyAwIDAgMCAwIDIuNjI0aDExLjYyNWExLjMxMyAxLjMxMyAwIDAgMCAwLTIuNjI0em0zLTMuNzVhMS4zMTMgMS4zMTMgMCAwIDAgMCAyLjYyNGgxMS42MjVhMS4zMTMgMS4zMTMgMCAwIDAgMC0yLjYyNHptLTMtMy43NWExLjMxMyAxLjMxMyAwIDAgMCAwIDIuNjI1aDExLjYyNWExLjMxMyAxLjMxMyAwIDAgMCAwLTIuNjI1eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE0LjAyNSAwYzMuNDkyIDAgNS4yMzcgMCA2LjU3MS42OGE2LjI0IDYuMjQgMCAwIDEgMi43MjUgMi43MjRDMjQgNC43MzggMjQgNi40ODQgMjQgOS45NzV2NC4wNWMwIDMuNDkyIDAgNS4yMzctLjY4IDYuNTcxYTYuMjQgNi4yNCAwIDAgMS0yLjcyNCAyLjcyNWMtMS4zMzQuNjc5LTMuMDguNjc5LTYuNTcxLjY3OWgtNC4wNWMtMy40OTIgMC01LjIzNyAwLTYuNTcxLS42OEE2LjI0IDYuMjQgMCAwIDEgLjY4IDIwLjU5N0MwIDE5LjI2MiAwIDE3LjUxNiAwIDE0LjAyNXYtNC4wNWMwLTMuNDkyIDAtNS4yMzcuNjgtNi41NzFBNi4yMyA2LjIzIDAgMCAxIDMuNDA0LjY4QzQuNzM4IDAgNi40ODQgMCA5Ljk3NSAwek03LjY4OCAxNi4zMTNhMS4zMTMgMS4zMTMgMCAwIDAgMCAyLjYyNWgxMS42MjVhMS4zMTMgMS4zMTMgMCAwIDAgMC0yLjYyNXptLTMtMy43NWExLjMxMyAxLjMxMyAwIDAgMCAwIDIuNjI0aDExLjYyNWExLjMxMyAxLjMxMyAwIDAgMCAwLTIuNjI0em0zLTMuNzVhMS4zMTMgMS4zMTMgMCAwIDAgMCAyLjYyNGgxMS42MjVhMS4zMTMgMS4zMTMgMCAwIDAgMC0yLjYyNHptLTMtMy43NWExLjMxMyAxLjMxMyAwIDAgMCAwIDIuNjI1aDExLjYyNWExLjMxMyAxLjMxMyAwIDAgMCAwLTIuNjI1eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTQuMDI1IDBjMy40OTIgMCA1LjIzNyAwIDYuNTcxLjY4YTYuMjQgNi4yNCAwIDAgMSAyLjcyNSAyLjcyNEMyNCA0LjczOCAyNCA2LjQ4NCAyNCA5Ljk3NXY0LjA1YzAgMy40OTIgMCA1LjIzNy0uNjggNi41NzFhNi4yNCA2LjI0IDAgMCAxLTIuNzI0IDIuNzI1Yy0xLjMzNC42NzktMy4wOC42NzktNi41NzEuNjc5aC00LjA1Yy0zLjQ5MiAwLTUuMjM3IDAtNi41NzEtLjY4QTYuMjQgNi4yNCAwIDAgMSAuNjggMjAuNTk3QzAgMTkuMjYyIDAgMTcuNTE2IDAgMTQuMDI1di00LjA1YzAtMy40OTIgMC01LjIzNy42OC02LjU3MUE2LjIzIDYuMjMgMCAwIDEgMy40MDQuNjhDNC43MzggMCA2LjQ4NCAwIDkuOTc1IDB6TTcuNjg4IDE2LjMxM2ExLjMxMyAxLjMxMyAwIDAgMCAwIDIuNjI1aDExLjYyNWExLjMxMyAxLjMxMyAwIDAgMCAwLTIuNjI1em0tMy0zLjc1YTEuMzEzIDEuMzEzIDAgMCAwIDAgMi42MjRoMTEuNjI1YTEuMzEzIDEuMzEzIDAgMCAwIDAtMi42MjR6bTMtMy43NWExLjMxMyAxLjMxMyAwIDAgMCAwIDIuNjI0aDExLjYyNWExLjMxMyAxLjMxMyAwIDAgMCAwLTIuNjI0em0tMy0zLjc1YTEuMzEzIDEuMzEzIDAgMCAwIDAgMi42MjVoMTEuNjI1YTEuMzEzIDEuMzEzIDAgMCAwIDAtMi42MjV6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type LmStudioLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** LM Studio, brand colour #000000. */
export function LmStudioLogo({ size = 48, variant = "icon", color = "currentColor", alt = "LM Studio", style, ...props }: LmStudioLogoProps) {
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

export default LmStudioLogo;
