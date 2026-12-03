// NuGet logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMDQ4ODAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEuOTk4LjM0MmExLjk5NyAxLjk5NyAwIDEgMCAwIDMuOTk1IDEuOTk3IDEuOTk3IDAgMCAwIDAtMy45OTVtOS4xOCA0LjM0YTYuMTU2IDYuMTU2IDAgMCAwLTYuMTUzIDYuMTU1djYuNjY3YzAgMy40IDIuNzU2IDYuMTU0IDYuMTU0IDYuMTU0aDYuNjY3YzMuNCAwIDYuMTU0LTIuNzU1IDYuMTU0LTYuMTU0di02LjY2N2E2LjE1NCA2LjE1NCAwIDAgMC02LjE1NC02LjE1NXptLTEuNDc3IDIuOGEyLjQ5NiAyLjQ5NiAwIDEgMSAwIDQuOTkzIDIuNDk2IDIuNDk2IDAgMCAxIDAtNC45OTNtNy45NjggNi4xNmEzLjk5NiAzLjk5NiAwIDEgMS0uMDAyIDcuOTkyIDMuOTk2IDMuOTk2IDAgMCAxIC4wMDItNy45OTIiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMDYyYWUiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEuOTk4LjM0MmExLjk5NyAxLjk5NyAwIDEgMCAwIDMuOTk1IDEuOTk3IDEuOTk3IDAgMCAwIDAtMy45OTVtOS4xOCA0LjM0YTYuMTU2IDYuMTU2IDAgMCAwLTYuMTUzIDYuMTU1djYuNjY3YzAgMy40IDIuNzU2IDYuMTU0IDYuMTU0IDYuMTU0aDYuNjY3YzMuNCAwIDYuMTU0LTIuNzU1IDYuMTU0LTYuMTU0di02LjY2N2E2LjE1NCA2LjE1NCAwIDAgMC02LjE1NC02LjE1NXptLTEuNDc3IDIuOGEyLjQ5NiAyLjQ5NiAwIDEgMSAwIDQuOTkzIDIuNDk2IDIuNDk2IDAgMCAxIDAtNC45OTNtNy45NjggNi4xNmEzLjk5NiAzLjk5NiAwIDEgMS0uMDAyIDcuOTkyIDMuOTk2IDMuOTk2IDAgMCAxIC4wMDItNy45OTIiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMS45OTguMzQyYTEuOTk3IDEuOTk3IDAgMSAwIDAgMy45OTUgMS45OTcgMS45OTcgMCAwIDAgMC0zLjk5NW05LjE4IDQuMzRhNi4xNTYgNi4xNTYgMCAwIDAtNi4xNTMgNi4xNTV2Ni42NjdjMCAzLjQgMi43NTYgNi4xNTQgNi4xNTQgNi4xNTRoNi42NjdjMy40IDAgNi4xNTQtMi43NTUgNi4xNTQtNi4xNTR2LTYuNjY3YTYuMTU0IDYuMTU0IDAgMCAwLTYuMTU0LTYuMTU1em0tMS40NzcgMi44YTIuNDk2IDIuNDk2IDAgMSAxIDAgNC45OTMgMi40OTYgMi40OTYgMCAwIDEgMC00Ljk5M203Ljk2OCA2LjE2YTMuOTk2IDMuOTk2IDAgMSAxLS4wMDIgNy45OTIgMy45OTYgMy45OTYgMCAwIDEgLjAwMi03Ljk5MiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type NugetLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** NuGet, brand colour #004880. */
export function NugetLogo({ size = 48, variant = "icon", color = "currentColor", alt = "NuGet", style, ...props }: NugetLogoProps) {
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

export default NugetLogo;
