// ESLint logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyNSI+PHBhdGggZmlsbD0iIzgwODBmMiIgZD0ibTc4IDgwLjYgNDguNS0yOGE0IDQgMCAwIDEgNCAwbDQ4LjUgMjhhNCA0IDAgMCAxIDIgMy40djU2YTQgNCAwIDAgMS0yIDMuNWwtNDguNSAyOGE0IDQgMCAwIDEtNCAwbC00OC41LTI4YTQgNCAwIDAgMS0yLTMuNFY4NGE0IDQgMCAwIDEgMi0zLjQiLz48cGF0aCBmaWxsPSIjNGIzMmMzIiBkPSJtMjU0LjQgMTA3LjQtNTgtMTAxYy0yLjItMy43LTYtNi40LTEwLjMtNi40SDY5LjljLTQuMiAwLTguMSAyLjctMTAuMiA2LjRMMS42IDEwNy4yYTEyIDEyIDAgMCAwIDAgMTJsNTggMTAwLjJjMi4yIDMuNiA2IDUuNSAxMC4zIDUuNWgxMTYuMmM0LjIgMCA4LjEtMS44IDEwLjItNS41TDI1NC40IDExOWMyLjEtMy42IDIuMS04IDAtMTEuNm0tNDggNDguNnEtLjIgMi40LTIuMyAzLjZsLTc0IDQyLjdhNCA0IDAgMCAxLTQuMiAwbC03NC00Mi43YTQgNCAwIDAgMS0yLjItMy42VjcwLjZxLjEtMi4zIDIuMi0zLjZsNzQtNDIuN2E0IDQgMCAwIDEgNC4yIDBMMjA0IDY3cTIgMS4zIDIuMiAzLjZ6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyNSI+PHBhdGggZmlsbD0iIzgwODBmMiIgZD0ibTc4IDgwLjYgNDguNS0yOGE0IDQgMCAwIDEgNCAwbDQ4LjUgMjhhNCA0IDAgMCAxIDIgMy40djU2YTQgNCAwIDAgMS0yIDMuNWwtNDguNSAyOGE0IDQgMCAwIDEtNCAwbC00OC41LTI4YTQgNCAwIDAgMS0yLTMuNFY4NGE0IDQgMCAwIDEgMi0zLjQiLz48cGF0aCBmaWxsPSIjNWM0NGNmIiBkPSJtMjU0LjQgMTA3LjQtNTgtMTAxYy0yLjItMy43LTYtNi40LTEwLjMtNi40SDY5LjljLTQuMiAwLTguMSAyLjctMTAuMiA2LjRMMS42IDEwNy4yYTEyIDEyIDAgMCAwIDAgMTJsNTggMTAwLjJjMi4yIDMuNiA2IDUuNSAxMC4zIDUuNWgxMTYuMmM0LjIgMCA4LjEtMS44IDEwLjItNS41TDI1NC40IDExOWMyLjEtMy42IDIuMS04IDAtMTEuNm0tNDggNDguNnEtLjIgMi40LTIuMyAzLjZsLTc0IDQyLjdhNCA0IDAgMCAxLTQuMiAwbC03NC00Mi43YTQgNCAwIDAgMS0yLjItMy42VjcwLjZxLjEtMi4zIDIuMi0zLjZsNzQtNDIuN2E0IDQgMCAwIDEgNC4yIDBMMjA0IDY3cTIgMS4zIDIuMiAzLjZ6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtNy4yNiA5LjEzIDQuNTYtMi42M2EuNC40IDAgMCAxIC4zNiAwbDQuNTYgMi42M2EuNC40IDAgMCAxIC4xOS4zMnY1LjI3YS40LjQgMCAwIDEtLjE5LjMxbC00LjU2IDIuNjRhLjQuNCAwIDAgMS0uMzYgMGwtNC41Ni0yLjY0YS40LjQgMCAwIDEtLjE5LS4zMlY5LjQ1YS40LjQgMCAwIDEgLjE5LS4zMm0xNi42IDIuNEwxOC40IDIuMDZjLS4yLS4zNS0uNTctLjYtLjk2LS42SDYuNTVjLS40IDAtLjc2LjI1LS45NS42TC4xNCAxMS41YTEuMSAxLjEgMCAwIDAgMCAxLjEybDUuNDUgOS40Yy4yLjM0LjU2LjUxLjk2LjUxaDEwLjg5Yy40IDAgLjc2LS4xNy45Ni0uNTFsNS40NC05LjQxYTEuMSAxLjEgMCAwIDAgMC0xLjA5bS00LjUgNC41NmEuNC40IDAgMCAxLS4yMS4zM2wtNi45NCA0YS40LjQgMCAwIDEtLjQgMGwtNi45My00YS40LjQgMCAwIDEtLjIxLS4zM3YtOGEuNC40IDAgMCAxIC4yLS4zNGw2Ljk0LTRhLjQuNCAwIDAgMSAuNCAwbDYuOTQgNGEuNC40IDAgMCAxIC4yLjM0eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type EslintLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** ESLint, brand colour #4B32C3. */
export function EslintLogo({ size = 48, variant = "icon", color = "currentColor", alt = "ESLint", style, ...props }: EslintLogoProps) {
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

export default EslintLogo;
