// Vitest logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIzNCI+PHRpdGxlPnZpdGVzdDwvdGl0bGU+PHBhdGggZmlsbD0iI2ZjYzcyYiIgZD0ibTE5Mi4xMiA3MC44LTYxLjIgODguNWE1LjMgNS4zIDAgMCAxLTIuNjggMiA1LjMgNS4zIDAgMCAxLTMuMzQgMCA1LjMgNS4zIDAgMCAxLTIuNjYtMi4wMiA1LjIgNS4yIDAgMCAxLS45LTMuMmwyLjQ1LTQ4Ljg1LTM5LjU1LTguMzlhNSA1IDAgMCAxLTIuMjktMS4xMiA1LjIgNS4yIDAgMCAxLTEuODMtNC41OCA1IDUgMCAwIDEgLjktMi4zOGw2MS4yLTg4LjQ5YTUuMyA1LjMgMCAwIDEgNi4wMS0yIDUuMiA1LjIgMCAwIDEgMi42NiAyLjAxYy42NS45NS45NiAyLjA3LjkgMy4ybC0yLjQ0IDQ4Ljg2IDM5LjU0IDguMzlhNSA1IDAgMCAxIDIuMyAxLjExIDUuMiA1LjIgMCAwIDEgMS44MiA0LjU5IDUgNSAwIDAgMS0uOSAyLjM4Ii8+PHBhdGggZmlsbD0iIzcyOWIxYiIgZD0iTTEyOC4wMyAyMzMuNTRhMTIuNCAxMi40IDAgMCAxLTguNzctMy42M2wtNTcuODMtNTcuODNhMTIuNCAxMi40IDAgMCAxIC4wMy0xNy41IDEyLjQgMTIuNCAwIDAgMSAxNy41LS4wMmw0OS4wNyA0OS4wNkwyMzQuOTEgOTYuNzNhMTIuMzkgMTIuMzkgMCAwIDEgMTcuNTIgMTcuNTNMMTM2Ljc5IDIyOS45YTEyLjMgMTIuMyAwIDAgMS04Ljc2IDMuNjMiLz48cGF0aCBmaWxsPSIjNzI5YjFiIiBmaWxsLW9wYWNpdHk9Ii41IiBkPSJNMTI3Ljk4IDIzMy41NGExMi40IDEyLjQgMCAwIDAgOC43Ni0zLjYzbDU3LjgzLTU3LjgzYTEyLjQgMTIuNCAwIDAgMCAzLjYtOC43NSAxMi40IDEyLjQgMCAwIDAtMTIuMzctMTIuMzggMTIuNCAxMi40IDAgMCAwLTguNzYgMy42MWwtNDkuMDYgNDkuMDZMMjEuMDcgOTYuNzNhMTIuNCAxMi40IDAgMCAwLTE3LjUyIDE3LjUzTDExOS4yIDIyOS45YTEyLjQgMTIuNCAwIDAgMCA4Ljc2IDMuNjMiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuNTQ1IDIzLjNhLjYxMy42MTMgMCAwIDEtLjg5NS4xOTdMLjI1MiAxNS45MzZBLjYxLjYxIDAgMCAxIDAgMTUuNDM5VjYuMzI1YzAtLjUwMi41NjktLjc5Mi45NzUtLjQ5N2w2LjM1OCA0LjYyNGMuNTk0LjQzMyAxLjQzMi4yNSAxLjc5My0uMzlMMTQuMzkzLjdhLjYyLjYyIDAgMCAxIC41MzUtLjMxNGg4LjQ1NWEuNjEzLjYxMyAwIDAgMSAuNTM3LjkxNnoiLz48L3N2Zz4K\") center / contain no-repeat";

export type VitestLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Vitest, brand colour #00FF74. */
export function VitestLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Vitest", style, ...props }: VitestLogoProps) {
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

export default VitestLogo;
