// YAML logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNjYjE3MWUiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTAgLjk3IDQuMTExIDYuNDUzdjQuMDloMi42Mzh2LTQuMDlMMTEuMDUzLjk2OUg4LjIxNEw1LjU4IDUuMTI1IDIuOTY1Ljk2OVptMTIuMDkzLjAyNC00LjQ3IDEwLjU0NGgyLjExNGwuOTctMi4zNDVoNC43NzVsLjgwNCAyLjM0NWgyLjI2TDE0LjI1NS45OTRabTEuMTMzIDIuMjI1IDEuNDYzIDMuODdoLTMuMDk2em0zLjA2IDkuNDc1djEwLjI5SDI0di0yLjE5OWgtNS40NTR2LTguMDkxem0tMTIuMTc1LjAwMnYxMC4zMzVoMi4yMTd2LTcuMTI5bDIuMzIgNC43OTJoMS43NDZsMi40LTQuOTZ2Ny4yOTVoMi4xMjdWMTIuNjk2aC0yLjkwNEw5LjQ0IDE3LjM3bC0yLjQ1NS00LjY3NFoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMCAuOTcgNC4xMTEgNi40NTN2NC4wOWgyLjYzOHYtNC4wOUwxMS4wNTMuOTY5SDguMjE0TDUuNTggNS4xMjUgMi45NjUuOTY5Wm0xMi4wOTMuMDI0LTQuNDcgMTAuNTQ0aDIuMTE0bC45Ny0yLjM0NWg0Ljc3NWwuODA0IDIuMzQ1aDIuMjZMMTQuMjU1Ljk5NFptMS4xMzMgMi4yMjUgMS40NjMgMy44N2gtMy4wOTZ6bTMuMDYgOS40NzV2MTAuMjlIMjR2LTIuMTk5aC01LjQ1NHYtOC4wOTF6bS0xMi4xNzUuMDAydjEwLjMzNWgyLjIxN3YtNy4xMjlsMi4zMiA0Ljc5MmgxLjc0NmwyLjQtNC45NnY3LjI5NWgyLjEyN1YxMi42OTZoLTIuOTA0TDkuNDQgMTcuMzdsLTIuNDU1LTQuNjc0WiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type YamlLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** YAML, brand colour #CB171E. */
export function YamlLogo({ size = 48, variant = "icon", color = "currentColor", alt = "YAML", style, ...props }: YamlLogoProps) {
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

export default YamlLogo;
