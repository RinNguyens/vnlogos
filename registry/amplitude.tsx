// Amplitude logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkFtcGxpdHVkZTwvdGl0bGU+PHBhdGggZmlsbD0iIzEwMDY5ZiIgZD0iTTEyOCAwYTEyOCAxMjggMCAxIDEgMCAyNTYgMTI4IDEyOCAwIDAgMSAwLTI1Nm0tMTcgMzkuMWMtMTUuNyAwLTMwIDI1LjUtNDIuMyA3NS40cS0xMyAwLTI0LS4zaC00YTguOSA4LjkgMCAwIDAgLjMgMTcuNmwuMS4xaDIzLjZhNTc4IDU3OCAwIDAgMC01LjcgMjkuNGwtLjcgNC4ydi4yYTYgNiAwIDAgMCAyLjcgNSA2IDYgMCAwIDAgOC4xLTEuOWwuMi4yIDExLjYtMzdoNTUuN2E1MDggNTA4IDAgMCAwIDE0LjUgNDguM2MzLjIgOC40IDEwLjUgMjcuOSAyMi43IDI4aC4yYzE4LjkgMCAyNi4zLTMwLjYgMzEuMi01MC44cTEuNi02LjcgMi44LTExbC4zLTEgLjEtLjJhMi45IDIuOSAwIDAgMC01LjYtMS43bC0uNCAxLjEtNC40IDEyLjR2LjNjLTguMyAyMy4yLTEyIDMzLjgtMTkuNCAzMy44aC0uNGMtOS40IDAtMTguMi0zOC4yLTIxLjYtNTIuNXEtLjctMy44LTEuNi02LjhoNjAuN3ExLjYgMCAzLjEtLjhsLjMtLjEuMy0uMi4yLS4xLjQtLjQuMi0uMnExLjgtMS42IDIuMy0zLjdhNi43IDYuNyAwIDAgMC01LjMtOGgtMS4zbC0xLS4yYy0yMS40LTEuNS00My41LTIuMS02NC4yLTIuNXYtLjJjLTEwLTM3LjgtMjIuNi03Ni40LTM5LjYtNzYuNG0tLjcgMTdxMS40IDAgMi40IDEuNWMxLjggMi43IDQuOSA5IDkuNCAyMi43YTU5OSA1OTkgMCAwIDEgMTAuMiAzNWwtNDAuOC0uNmgtNi44YzcuNi0zMCAxNy01Mi42IDIzLjgtNThxLjgtLjUgMS44LS42Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkFtcGxpdHVkZTwvdGl0bGU+PHBhdGggZmlsbD0iIzUyNDZmOCIgZD0iTTEyOCAwYTEyOCAxMjggMCAxIDEgMCAyNTYgMTI4IDEyOCAwIDAgMSAwLTI1Nm0tMTcgMzkuMWMtMTUuNyAwLTMwIDI1LjUtNDIuMyA3NS40cS0xMyAwLTI0LS4zaC00YTguOSA4LjkgMCAwIDAgLjMgMTcuNmwuMS4xaDIzLjZhNTc4IDU3OCAwIDAgMC01LjcgMjkuNGwtLjcgNC4ydi4yYTYgNiAwIDAgMCAyLjcgNSA2IDYgMCAwIDAgOC4xLTEuOWwuMi4yIDExLjYtMzdoNTUuN2E1MDggNTA4IDAgMCAwIDE0LjUgNDguM2MzLjIgOC40IDEwLjUgMjcuOSAyMi43IDI4aC4yYzE4LjkgMCAyNi4zLTMwLjYgMzEuMi01MC44cTEuNi02LjcgMi44LTExbC4zLTEgLjEtLjJhMi45IDIuOSAwIDAgMC01LjYtMS43bC0uNCAxLjEtNC40IDEyLjR2LjNjLTguMyAyMy4yLTEyIDMzLjgtMTkuNCAzMy44aC0uNGMtOS40IDAtMTguMi0zOC4yLTIxLjYtNTIuNXEtLjctMy44LTEuNi02LjhoNjAuN3ExLjYgMCAzLjEtLjhsLjMtLjEuMy0uMi4yLS4xLjQtLjQuMi0uMnExLjgtMS42IDIuMy0zLjdhNi43IDYuNyAwIDAgMC01LjMtOGgtMS4zbC0xLS4yYy0yMS40LTEuNS00My41LTIuMS02NC4yLTIuNXYtLjJjLTEwLTM3LjgtMjIuNi03Ni40LTM5LjYtNzYuNG0tLjcgMTdxMS40IDAgMi40IDEuNWMxLjggMi43IDQuOSA5IDkuNCAyMi43YTU5OSA1OTkgMCAwIDEgMTAuMiAzNWwtNDAuOC0uNmgtNi44YzcuNi0zMCAxNy01Mi42IDIzLjgtNThxLjgtLjUgMS44LS42Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkFtcGxpdHVkZTwvdGl0bGU+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTI4IDBhMTI4IDEyOCAwIDEgMSAwIDI1NiAxMjggMTI4IDAgMCAxIDAtMjU2bS0xNyAzOS4xYy0xNS43IDAtMzAgMjUuNS00Mi4zIDc1LjRxLTEzIDAtMjQtLjNoLTRhOC45IDguOSAwIDAgMCAuMyAxNy42bC4xLjFoMjMuNmE1NzggNTc4IDAgMCAwLTUuNyAyOS40bC0uNyA0LjJ2LjJhNiA2IDAgMCAwIDIuNyA1IDYgNiAwIDAgMCA4LjEtMS45bC4yLjIgMTEuNi0zN2g1NS43YTUwOCA1MDggMCAwIDAgMTQuNSA0OC4zYzMuMiA4LjQgMTAuNSAyNy45IDIyLjcgMjhoLjJjMTguOSAwIDI2LjMtMzAuNiAzMS4yLTUwLjhxMS42LTYuNyAyLjgtMTFsLjMtMSAuMS0uMmEyLjkgMi45IDAgMCAwLTUuNi0xLjdsLS40IDEuMS00LjQgMTIuNHYuM2MtOC4zIDIzLjItMTIgMzMuOC0xOS40IDMzLjhoLS40Yy05LjQgMC0xOC4yLTM4LjItMjEuNi01Mi41cS0uNy0zLjgtMS42LTYuOGg2MC43cTEuNiAwIDMuMS0uOGwuMy0uMS4zLS4yLjItLjEuNC0uNC4yLS4ycTEuOC0xLjYgMi4zLTMuN2E2LjcgNi43IDAgMCAwLTUuMy04aC0xLjNsLTEtLjJjLTIxLjQtMS41LTQzLjUtMi4xLTY0LjItMi41di0uMmMtMTAtMzcuOC0yMi42LTc2LjQtMzkuNi03Ni40bS0uNyAxN3ExLjQgMCAyLjQgMS41YzEuOCAyLjcgNC45IDkgOS40IDIyLjdhNTk5IDU5OSAwIDAgMSAxMC4yIDM1bC00MC44LS42aC02LjhjNy42LTMwIDE3LTUyLjYgMjMuOC01OHEuOC0uNSAxLjgtLjYiLz48L3N2Zz4K\") center / contain no-repeat";

export type AmplitudeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Amplitude, brand colour #10069F. */
export function AmplitudeLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Amplitude", style, ...props }: AmplitudeLogoProps) {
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

export default AmplitudeLogo;
