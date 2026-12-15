// Mastodon logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3NCI+PHBhdGggZmlsbD0iIzMwODhkNCIgZD0iTTI0OS45IDE2NGMtMy44IDE5LjQtMzMuNiA0MC41LTY4IDQ0LjZhMzIyIDMyMiAwIDAgMS01NC4yIDMuM2MtMzAuNy0xLjUtNTUtNy40LTU1LTcuNHEwIDQuNi42IDguNWM0IDMwLjMgMzAgMzIuMSA1NC43IDMzIDI1IC44IDQ3LjEtNi4yIDQ3LjEtNi4ybDEgMjIuNnMtMTcuNCA5LjMtNDguNCAxMWMtMTcuMSAxLTM4LjQtLjQtNjMuMS03QzEwLjkgMjUyLjMgMS42IDE5NSAuMiAxMzdjLS40LTE3LjMtLjEtMzMuNS0uMS00Ny4xQzAgMzAuNSAzOSAxMyAzOSAxMyA1OC42IDQgOTIuMy4zIDEyNy4zIDBoLjhjMzUgLjMgNjguNyA0IDg4LjMgMTMgMCAwIDM4LjkgMTcuNSAzOC45IDc2LjkgMCAwIC41IDQzLjgtNS40IDc0LjIiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMjA5LjQgOTQuNXY3MS45SDE4MVY5Ni42cTAtMjIuMS0xOC41LTIyLjItMjAuNiAwLTIwLjYgMjYuNFYxMzloLTI4LjN2LTM4LjJxMC0yNi4zLTIwLjYtMjYuNC0xOC41IDAtMTguNSAyMi4ydjY5LjhINDUuOXYtNzJxMC0yMiAxMS4zLTM1YTM5IDM5IDAgMCAxIDMwLjQtMTNxMjIgMCAzMyAxNi44bDcgMTEuOSA3LjItMTEuOWEzNyAzNyAwIDAgMSAzMi45LTE2LjggMzkgMzkgMCAwIDEgMzAuNSAxMyA1MiA1MiAwIDAgMSAxMS4yIDM1Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjMuMjcgNS4zMWMtLjM1LTIuNTctMi42Mi00LjYtNS4zLTVDMTcuNS4yNCAxNS43OCAwIDExLjggMGgtLjAzQzcuOCAwIDYuOTUuMjQgNi41LjMgMy44OC43IDEuNSAyLjUzLjkyIDUuMTRhMTYgMTYgMCAwIDAtLjI2IDRjLjA4IDEuODguMDkgMy43NS4yNiA1LjYxcS4xOCAxLjg2LjYyIDMuNjhjLjU1IDIuMjQgMi43OCA0LjEgNC45NiA0Ljg2IDIuMzQuOCA0Ljg1LjkyIDcuMjYuMzhsLjc4LS4yMWMuNTktLjE5IDEuMjctLjQgMS43OC0uNzZsLjAyLS4wNHYtMS44bC0uMDItLjA1aC0uMDVhMjAgMjAgMCAwIDEtNC43LjU0Yy0yLjczIDAtMy40Ny0xLjI5LTMuNjgtMS44MmE2IDYgMCAwIDEtLjMyLTEuNDMuMDUuMDUgMCAwIDEgLjA3LS4wNnEyLjI5LjU0IDQuNjMuNTVsMS4xMy0uMDFjMS41Ny0uMDUgMy4yMi0uMTMgNC43Ni0uNDJsLjExLS4wM2MyLjQ0LS40NiA0Ljc2LTEuOTIgNS01LjZsLjAyLTEuNjdjMC0uNTEuMTctMy42My0uMDItNS41NW0tMy43NSA5LjJoLTIuNTZWOC4yOXEwLTEuOTYtMS42Ny0xLjk4LTEuODUuMDEtMS44NSAyLjM1djMuNEgxMC45di0zLjRxMC0yLjM1LTEuODUtMi4zNS0xLjY3IDAtMS42NyAxLjk4djYuMjJINC44MlY4LjFxMC0xLjk3IDEuMDEtMy4xMyAxLjA1LTEuMTYgMi43NC0xLjE2IDEuOTcgMCAyLjk3IDEuNWwuNjMgMS4wNi42NC0xLjA2cTEtMS41IDIuOTYtMS41IDEuNy4wMSAyLjc0IDEuMTYgMS4wMSAxLjE2IDEuMDEgMy4xMnoiLz48L3N2Zz4K\") center / contain no-repeat";

export type MastodonLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Mastodon, brand colour #6364FF. */
export function MastodonLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Mastodon", style, ...props }: MastodonLogoProps) {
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

export default MastodonLogo;
