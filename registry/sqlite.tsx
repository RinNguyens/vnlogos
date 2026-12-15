// SQLite logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMDNiNTciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIxLjY4LjUyYy0xLjAzLS45Mi0yLjI4LS41NS0zLjUxLjU1bC0uNTUuNTNjLTIuMTEgMi4yNC00LjA3IDYuMzgtNC42OCA5LjU0LjI0LjQ4LjQzIDEuMS41NSAxLjU2bC4xNi43LS4xLS4yOS0uMDQtLjE0LS4wNC0uMDhjLS4xNC0uMzItLjUyLTEtLjY4LTEuM3EtLjIyLjY0LS4zOCAxLjE4Yy40OC44OS43OCAyLjQuNzggMi40bC0uMTUtLjQ0Yy0uMS0uMy0uNjQtMS4yNC0uNzctMS40Ni0uMjIuOC0uMyAxLjM0LS4yMyAxLjQ4LjE2LjI1LjMuNy40MyAxLjE4LjI4IDEuMS40OCAyLjQ0LjQ4IDIuNDRsLjAyLjIyYTIyIDIyIDAgMCAwIC4wNSAyLjc1Yy4xIDEuMTUuMjggMi4xMy41IDIuNjZsLjE2LS4wOGMtLjM0LTEuMDQtLjQ3LTIuNC0uNDEtMy45Ny4wOS0yLjQuNjQtNS4zIDEuNjYtOC4zIDEuNzItNC41NSA0LjExLTguMiA2LjMtOS45NS0yIDEuOC00LjcgNy42My01LjUgOS43OWEzOSAzOSAwIDAgMC0xLjkzIDYuODZjLjY2LTIuMDQgMi44Mi0yLjkyIDIuODItMi45MnMxLjA2LTEuMyAyLjMtMy4xNmMtLjc1LjE3LTEuOTYuNDYtMi4zNy42M2wtLjc2LjMzczEuOTQtMS4xOCAzLjYxLTEuNzJDMjEuNyA3LjkgMjQuMiAyLjc3IDIxLjY4LjUyTTMuMSAxLjA2QTEuODQgMS44NCAwIDAgMCAxLjI3IDIuOXYxNi42YTEuODQgMS44NCAwIDAgMCAxLjg0IDEuODRoOS40MWEyMyAyMyAwIDAgMS0uMDUtMi43bC0uMDItLjJhMjcgMjcgMCAwIDAtLjQ3LTIuMzhjLS4xMi0uNDctLjI3LS45LS4zNy0xLjA2LS4xMS0uMi0uMS0uMzEtLjEtLjQzcTAtLjE4LjA0LS4zOWExMCAxMCAwIDAgMSAuMjQtMS4wNGwuMjEtLjAzcTAtLjA2LS4wMy0uMWwtLjA0LS4zOC4zOC0xLjIuMi0uMDEtLjAxLS4wNi0uMDUtLjMxYy42My0zLjI4IDIuNTktNy40NCA0LjgtOS44bC4yLS4xOVoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIxLjY4LjUyYy0xLjAzLS45Mi0yLjI4LS41NS0zLjUxLjU1bC0uNTUuNTNjLTIuMTEgMi4yNC00LjA3IDYuMzgtNC42OCA5LjU0LjI0LjQ4LjQzIDEuMS41NSAxLjU2bC4xNi43LS4xLS4yOS0uMDQtLjE0LS4wNC0uMDhjLS4xNC0uMzItLjUyLTEtLjY4LTEuM3EtLjIyLjY0LS4zOCAxLjE4Yy40OC44OS43OCAyLjQuNzggMi40bC0uMTUtLjQ0Yy0uMS0uMy0uNjQtMS4yNC0uNzctMS40Ni0uMjIuOC0uMyAxLjM0LS4yMyAxLjQ4LjE2LjI1LjMuNy40MyAxLjE4LjI4IDEuMS40OCAyLjQ0LjQ4IDIuNDRsLjAyLjIyYTIyIDIyIDAgMCAwIC4wNSAyLjc1Yy4xIDEuMTUuMjggMi4xMy41IDIuNjZsLjE2LS4wOGMtLjM0LTEuMDQtLjQ3LTIuNC0uNDEtMy45Ny4wOS0yLjQuNjQtNS4zIDEuNjYtOC4zIDEuNzItNC41NSA0LjExLTguMiA2LjMtOS45NS0yIDEuOC00LjcgNy42My01LjUgOS43OWEzOSAzOSAwIDAgMC0xLjkzIDYuODZjLjY2LTIuMDQgMi44Mi0yLjkyIDIuODItMi45MnMxLjA2LTEuMyAyLjMtMy4xNmMtLjc1LjE3LTEuOTYuNDYtMi4zNy42M2wtLjc2LjMzczEuOTQtMS4xOCAzLjYxLTEuNzJDMjEuNyA3LjkgMjQuMiAyLjc3IDIxLjY4LjUyTTMuMSAxLjA2QTEuODQgMS44NCAwIDAgMCAxLjI3IDIuOXYxNi42YTEuODQgMS44NCAwIDAgMCAxLjg0IDEuODRoOS40MWEyMyAyMyAwIDAgMS0uMDUtMi43bC0uMDItLjJhMjcgMjcgMCAwIDAtLjQ3LTIuMzhjLS4xMi0uNDctLjI3LS45LS4zNy0xLjA2LS4xMS0uMi0uMS0uMzEtLjEtLjQzcTAtLjE4LjA0LS4zOWExMCAxMCAwIDAgMSAuMjQtMS4wNGwuMjEtLjAzcTAtLjA2LS4wMy0uMWwtLjA0LS4zOC4zOC0xLjIuMi0uMDEtLjAxLS4wNi0uMDUtLjMxYy42My0zLjI4IDIuNTktNy40NCA0LjgtOS44bC4yLS4xOVoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjEuNjguNTJjLTEuMDMtLjkyLTIuMjgtLjU1LTMuNTEuNTVsLS41NS41M2MtMi4xMSAyLjI0LTQuMDcgNi4zOC00LjY4IDkuNTQuMjQuNDguNDMgMS4xLjU1IDEuNTZsLjE2LjctLjEtLjI5LS4wNC0uMTQtLjA0LS4wOGMtLjE0LS4zMi0uNTItMS0uNjgtMS4zcS0uMjIuNjQtLjM4IDEuMThjLjQ4Ljg5Ljc4IDIuNC43OCAyLjRsLS4xNS0uNDRjLS4xLS4zLS42NC0xLjI0LS43Ny0xLjQ2LS4yMi44LS4zIDEuMzQtLjIzIDEuNDguMTYuMjUuMy43LjQzIDEuMTguMjggMS4xLjQ4IDIuNDQuNDggMi40NGwuMDIuMjJhMjIgMjIgMCAwIDAgLjA1IDIuNzVjLjEgMS4xNS4yOCAyLjEzLjUgMi42NmwuMTYtLjA4Yy0uMzQtMS4wNC0uNDctMi40LS40MS0zLjk3LjA5LTIuNC42NC01LjMgMS42Ni04LjMgMS43Mi00LjU1IDQuMTEtOC4yIDYuMy05Ljk1LTIgMS44LTQuNyA3LjYzLTUuNSA5Ljc5YTM5IDM5IDAgMCAwLTEuOTMgNi44NmMuNjYtMi4wNCAyLjgyLTIuOTIgMi44Mi0yLjkyczEuMDYtMS4zIDIuMy0zLjE2Yy0uNzUuMTctMS45Ni40Ni0yLjM3LjYzbC0uNzYuMzNzMS45NC0xLjE4IDMuNjEtMS43MkMyMS43IDcuOSAyNC4yIDIuNzcgMjEuNjguNTJNMy4xIDEuMDZBMS44NCAxLjg0IDAgMCAwIDEuMjcgMi45djE2LjZhMS44NCAxLjg0IDAgMCAwIDEuODQgMS44NGg5LjQxYTIzIDIzIDAgMCAxLS4wNS0yLjdsLS4wMi0uMmEyNyAyNyAwIDAgMC0uNDctMi4zOGMtLjEyLS40Ny0uMjctLjktLjM3LTEuMDYtLjExLS4yLS4xLS4zMS0uMS0uNDNxMC0uMTguMDQtLjM5YTEwIDEwIDAgMCAxIC4yNC0xLjA0bC4yMS0uMDNxMC0uMDYtLjAzLS4xbC0uMDQtLjM4LjM4LTEuMi4yLS4wMS0uMDEtLjA2LS4wNS0uMzFjLjYzLTMuMjggMi41OS03LjQ0IDQuOC05LjhsLjItLjE5WiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type SqliteLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** SQLite, brand colour #003B57. */
export function SqliteLogo({ size = 48, variant = "icon", color = "currentColor", alt = "SQLite", style, ...props }: SqliteLogoProps) {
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

export default SqliteLogo;
