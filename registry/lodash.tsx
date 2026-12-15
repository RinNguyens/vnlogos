// Lodash logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIzMyI+PGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj48cGF0aCBmaWxsPSIjMDAwIiBkPSJNLjQgMGgyMy44djE1Ny45aDk0djE5LjVILjV6bTE4Mi44IDQ2LjVhNjAgNjAgMCAwIDEgNDYuNSAxMS45YzE0IDkuNyAyMS42IDI3IDIyLjcgNDMuMyAyLjEgMTkuNCAwIDM4LjktMTAuOCA1NS4xYTU3IDU3IDAgMCAxLTQyLjIgMjIuNyA2NiA2NiAwIDAgMS00OC43LTExLjkgNjcgNjcgMCAwIDEtMjEuNi00My4yIDc0IDc0IDAgMCAxIDEwLjgtNTIgNTUgNTUgMCAwIDEgNDMuMy0yNS45bTMuMiAxOC40YTQyIDQyIDAgMCAxIDMxLjQgOS43IDU0IDU0IDAgMCAxIDEzIDMwLjNjMSAxMS45IDAgMjQuOS01LjUgMzUuN2EzNy42IDM3LjYgMCAwIDEtNTcuMyAxMyA0NSA0NSAwIDAgMS0xNi4yLTI2IDc2IDc2IDAgMCAxIDQuMy00MSAzNyAzNyAwIDAgMSAzMC4zLTIxLjciLz48cGF0aCBmaWxsPSIjMzQ5MmZmIiBkPSJNLjQgMjA1LjVoMjU1LjJ2MjdILjR6Ii8+PC9nPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIzMyI+PGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNLjM5IDBoMjMuNzl2MTU3LjloOTQuMDl2MTkuNDZILjM5em0xODIuNzYgNDYuNWMxNi4yMy0yLjE2IDMzLjUzIDEuMDggNDYuNSAxMS45IDE0LjA3IDkuNzMgMjEuNjQgMjcuMDQgMjIuNzIgNDMuMjYgMi4xNiAxOS40NiAwIDM4LjkzLTEwLjgyIDU1LjE1YTU3IDU3IDAgMCAxLTQyLjE3IDIyLjcxYy0xNi4yMyAyLjE3LTM0LjYxLTEuMDgtNDguNjctMTEuOS0xMi45OC0xMC44LTE5LjQ3LTI3LjAzLTIxLjYzLTQzLjI1LTIuMTYtMTcuMyAwLTM2Ljc3IDEwLjgyLTUxLjkxIDguNjUtMTUuMTQgMjUuOTUtMjQuODggNDMuMjUtMjUuOTZtMy4yNSAxOC4zOWMxMC44MS0xLjA4IDIyLjcgMi4xNiAzMS4zNiA5LjczYTU0LjQgNTQuNCAwIDAgMSAxMi45OCAzMC4yOGMxLjA4IDExLjkgMCAyNC44OC01LjQgMzUuNjktNS40MiAxMC44MS0xNS4xNSAxOC4zOS0yNy4wNCAyMC41NS0xMC44MiAyLjE2LTIyLjcxLTEuMDgtMzAuMjktNy41Ny04LjY1LTYuNS0xNC4wNS0xNi4yMi0xNi4yMi0yNS45Ni0yLjE2LTE0LjA2LTEuMDgtMjguMTIgNC4zMy00MS4xIDUuNC0xMS44OSAxNy4zLTIwLjU0IDMwLjI4LTIxLjYyIi8+PHBhdGggZmlsbD0iIzM0OTJmZiIgZD0iTS4zOSAyMDUuNDhIMjU1LjZ2MjcuMDNILjR6Ii8+PC9nPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCAyMC4yNWgyNHYyLjU1SDB6TTE4LjA2IDUuMjFsLjIyLjAzYTUuNiA1LjYgMCAwIDEgNC44OSAyLjY4Yy44NCAxLjU2Ljk3IDMuNDYuNyA1LjE4YTUuMyA1LjMgMCAwIDEtMi42NCA0LjAzIDYuNSA2LjUgMCAwIDEtNy4wMS0uNTljLTItMS45NC0yLjQ2LTUuMTMtMS40NS03LjY4LjcxLTIuMiAzLTMuNjYgNS4zLTMuNjN6bS4yNCAxLjhoLS4xOWEzLjUgMy41IDAgMCAwLTMuMjggMi4yNGMtLjczIDEuODMtLjczIDQuMTcuNjkgNS43YTMuNTYgMy41NiAwIDAgMCA0Ljg4LjQzYzEuNTMtMS4zMSAxLjgzLTMuNTkgMS4zMi01LjQ1QTMuNiAzLjYgMCAwIDAgMTguMjYgN3pNMCAxLjIxaDIuMjR2MTQuODRoOC44NXYxLjgzSDB6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type LodashLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Lodash, brand colour #3492FF. */
export function LodashLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Lodash", style, ...props }: LodashLogoProps) {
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

export default LodashLogo;
