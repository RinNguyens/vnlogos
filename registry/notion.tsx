// Notion logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2OCI+PHRpdGxlPk5vdGlvbjwvdGl0bGU+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTE2IDExLjUgMTY0IC42YzE4LjMtMS42IDIzLS41IDM0LjQgNy44bDQ3LjIgMzMuM2M3LjggNS43IDEwLjQgNy4zIDEwLjQgMTMuNXYxODIuNWMwIDExLjUtNC4yIDE4LjItMTguNyAxOS4zTDY1LjQgMjY3LjRjLTEwLjkuNS0xNi0xLTIxLjgtOC4zTDguOCAyMTMuOEMyLjYgMjA1LjUgMCAxOTkuMyAwIDE5MlYyOS43YzAtOS4zIDQuMi0xNy4xIDE2LTE4LjIiLz48cGF0aCBkPSJtMTY0IC42LTE0OCAxMWMtMTEuOCAxLTE2IDguOC0xNiAxOC4xVjE5MmMwIDcuMyAyLjYgMTMuNSA4LjggMjEuOGwzNC44IDQ1LjNjNS43IDcuMiAxMSA4LjggMjEuOCA4LjNMMjM3LjMgMjU3YzE0LjUtMSAxOC43LTcuOCAxOC43LTE5LjNWNTUuMmMwLTUuOS0yLjMtNy42LTkuMi0xMi43bC0xLjItLjgtNDcuMi0zMy4zQzE4Ni45LjEgMTgyLjMtMSAxNjQgLjZNNjkuMyA1Mi4yYy0xNCAxLTE3LjIgMS4yLTI1LjItNS4zTDI0IDMwLjhjLTItMi4xLTEtNC43IDQuMS01LjJsMTQyLjMtMTAuNGMxMi0xIDE4LjIgMy4xIDIyLjkgNi43bDI0LjQgMTcuN2MxIC41IDMuNiAzLjcuNSAzLjdMNzEgNTJ6TTUzIDIzNi4ydi0xNTVjMC02LjcgMi05LjkgOC4zLTEwLjRMMjMwIDYxYzUuNy0uNSA4LjMgMy4yIDguMyAxMHYxNTMuOGMwIDYuOC0xIDEyLjUtMTAuNCAxM2wtMTYxLjQgOS40Yy05LjQuNS0xMy41LTIuNi0xMy41LTExTTIxMi40IDg5LjZjMSA0LjcgMCA5LjQtNC43IDEwbC03LjggMS41djExNC40cS0xMC4yIDUuNi0xOC4yIDUuN2MtOC4zIDAtMTAuNC0yLjYtMTYuNi0xMC40bC01MC45LTgwVjIwOGwxNi4xIDMuNnMwIDkuNC0xMyA5LjRsLTM1LjggMmMtMS0yIDAtNy4yIDMuNy04LjJsOS4zLTIuNlYxMDkuOGwtMTMtMWMtMS00LjcgMS42LTExLjUgOC44LTEybDM4LjUtMi42IDUzIDgxLjF2LTcxLjdsLTEzLjYtMS42Yy0xLTUuNyAzLjEtOS45IDguMy0xMC40eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2OCI+PHRpdGxlPk5vdGlvbjwvdGl0bGU+PHBhdGggZmlsbD0iIzBhMGEwYSIgZD0iTTE2IDExLjUgMTY0IC42YzE4LjMtMS42IDIzLS41IDM0LjQgNy44bDQ3LjIgMzMuM2M3LjggNS43IDEwLjQgNy4zIDEwLjQgMTMuNXYxODIuNWMwIDExLjUtNC4yIDE4LjItMTguNyAxOS4zTDY1LjQgMjY3LjRjLTEwLjkuNS0xNi0xLTIxLjgtOC4zTDguOCAyMTMuOEMyLjYgMjA1LjUgMCAxOTkuMyAwIDE5MlYyOS43YzAtOS4zIDQuMi0xNy4xIDE2LTE4LjIiLz48cGF0aCBkPSJtMTY0IC42LTE0OCAxMWMtMTEuOCAxLTE2IDguOC0xNiAxOC4xVjE5MmMwIDcuMyAyLjYgMTMuNSA4LjggMjEuOGwzNC44IDQ1LjNjNS43IDcuMiAxMSA4LjggMjEuOCA4LjNMMjM3LjMgMjU3YzE0LjUtMSAxOC43LTcuOCAxOC43LTE5LjNWNTUuMmMwLTUuOS0yLjMtNy42LTkuMi0xMi43bC0xLjItLjgtNDcuMi0zMy4zQzE4Ni45LjEgMTgyLjMtMSAxNjQgLjZNNjkuMyA1Mi4yYy0xNCAxLTE3LjIgMS4yLTI1LjItNS4zTDI0IDMwLjhjLTItMi4xLTEtNC43IDQuMS01LjJsMTQyLjMtMTAuNGMxMi0xIDE4LjIgMy4xIDIyLjkgNi43bDI0LjQgMTcuN2MxIC41IDMuNiAzLjcuNSAzLjdMNzEgNTJ6TTUzIDIzNi4ydi0xNTVjMC02LjcgMi05LjkgOC4zLTEwLjRMMjMwIDYxYzUuNy0uNSA4LjMgMy4yIDguMyAxMHYxNTMuOGMwIDYuOC0xIDEyLjUtMTAuNCAxM2wtMTYxLjQgOS40Yy05LjQuNS0xMy41LTIuNi0xMy41LTExTTIxMi40IDg5LjZjMSA0LjcgMCA5LjQtNC43IDEwbC03LjggMS41djExNC40cS0xMC4yIDUuNi0xOC4yIDUuN2MtOC4zIDAtMTAuNC0yLjYtMTYuNi0xMC40bC01MC45LTgwVjIwOGwxNi4xIDMuNnMwIDkuNC0xMyA5LjRsLTM1LjggMmMtMS0yIDAtNy4yIDMuNy04LjJsOS4zLTIuNlYxMDkuOGwtMTMtMWMtMS00LjcgMS42LTExLjUgOC44LTEybDM4LjUtMi42IDUzIDgxLjF2LTcxLjdsLTEzLjYtMS42Yy0xLTUuNyAzLjEtOS45IDguMy0xMC40eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNC40NiA0LjJjLjc0LjYxIDEuMDIuNTcgMi40My40N2wxMy4yMS0uNzljLjI4IDAgLjA1LS4yOC0uMDQtLjMybC0yLjItMS42Yy0uNDItLjMyLS45OC0uNy0yLjA2LS42TDMuMDIgMi4zYy0uNDcuMDUtLjU2LjI4LS4zNy40N3ptLjggMy4wOXYxMy45YzAgLjc1LjM3IDEuMDMgMS4yLjk4TDIxIDIxLjMzYy44NC0uMDQuOTMtLjU2LjkzLTEuMTZWNi4zNGMwLS42LS4yMy0uOTMtLjc0LS44OEw2IDYuMzVjLS41Ni4wNS0uNzUuMzMtLjc1Ljk0em0xNC4zMy43NGMuMS40MiAwIC44NC0uNDIuOWwtLjcuMTN2MTAuMjZxLS45Mi41LTEuNjQuNTJjLS43NCAwLS45My0uMjQtMS41LS45M2wtNC41Ny03LjE5djYuOTVsMS40NS4zM3MwIC44NC0xLjE3Ljg0bC0zLjIyLjE5Yy0uMS0uMTkgMC0uNjYuMzMtLjc1bC44NC0uMjN2LTkuMmwtMS4xNy0uMDljLS4xLS40Mi4xNC0xLjAzLjgtMS4wN2wzLjQ1LS4yNCA0Ljc2IDcuMjhWOS4zbC0xLjIxLS4xNGMtLjEtLjUxLjI4LS44OC43NS0uOTN6bS0xNy42NS03IDEzLjMtLjk3YzEuNjQtLjE0IDIuMDYtLjA1IDMuMDkuN2w0LjI1IDIuOThjLjcuNTEuOTMuNjUuOTMgMS4yMXYxNi4zOGMwIDEuMDMtLjM3IDEuNjQtMS42OCAxLjczbC0xNS40Ni45M2MtLjk4LjA1LTEuNDUtLjEtMS45Ni0uNzRsLTMuMTMtNC4wNmMtLjU2LS43NS0uOC0xLjMxLS44LTEuOTZWMi42N2MwLS44NC4zOC0xLjU0IDEuNDYtMS42MyIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type NotionLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Notion, brand colour #000000. */
export function NotionLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Notion", style, ...props }: NotionLogoProps) {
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

export default NotionLogo;
