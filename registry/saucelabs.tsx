// Sauce Labs logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2UxMjgyNiIgZD0ibTMxLjI4IDE2NS4wNSA2OC4yLjAzLTM4LjIgNzIuMDVBMTI3LjkgMTI3LjkgMCAwIDEgMTEuNCA3NS4yMmMyOS4xMy02NC4zNyAxMDQuOS05Mi45NCAxNjkuMjctNjMuODFMNTcuOSAxMzQuMTdoMTA5LjNsLTgwLjM4IDgxLjE4IDMzLjItNjIuNjNINDAuNDdBOTIgOTIgMCAwIDEgMzcuMSAxMjhhOTEgOTEgMCAwIDEgOTAuODgtOTAuODhjMS4wNyAwIDIuMTIuMDcgMy4xOS4wN2wxMS43LTExLjcyYTEwMSAxMDEgMCAwIDAtMTQuNjgtMS4wN0M3MS4wNyAyNC40IDI0LjQ1IDcwLjg3IDI0LjQ1IDEyOGExMDMgMTAzIDAgMCAwIDYuODMgMzcuMDVtMTYzLjQtMTQ2LjE5YTEyNy45IDEyNy45IDAgMCAxIDQ5LjkxIDE2MS45N2MtMjkuMTUgNjQuMzYtMTA0Ljk0IDkyLjktMTY5LjMgNjMuNzZMMTk3LjE0IDEyMS44SDg3LjUzbDgxLjYxLTgxLjIzLTMzLjIgNjIuN2g3OS41MmMzLjQxIDExLjQ5IDMuNDEgMjQuNzEgMy40MSAyNC43MUE5MSA5MSAwIDAgMSAxMjggMjE4Ljg3Yy0xLjIgMC0yLjQtLjA4LTMuNTgtLjA4bC0xMS42IDExLjdhMTA1IDEwNSAwIDAgMCAxNS4xOCAxLjEgMTA0IDEwNCAwIDAgMCAzNy4yNi02LjljNTMuMzUtMjAuNTQgNzkuOTUtODAuNDMgNTkuNDItMTMzLjc4aC02OC4yeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjMuNDMgNy4zNEEzIDMgMCAwIDAgMjEgNi4xMmgtN0wxMiAxMmg0Ljg0bC0yIDUuODhIMTBsLTIgNS44N2g5YTMgMyAwIDAgMCAyLjg1LTJsNC0xMS43NmEyLjkgMi45IDAgMCAwLS40Mi0yLjY1TTEwIDEySDcuMTZsMi01Ljg4SDE0bDItNS44N0g3YTMgMyAwIDAgMC0yLjg1IDJsLTQgMTEuNzZhMi45IDIuOSAwIDAgMCAuNDIgMi42NEEzIDMgMCAwIDAgMyAxNy44N2g3TDEyIDEyeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type SaucelabsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Sauce Labs, brand colour #3DDC91. */
export function SaucelabsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Sauce Labs", style, ...props }: SaucelabsLogoProps) {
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

export default SaucelabsLogo;
