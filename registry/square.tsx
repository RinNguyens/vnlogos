// Square logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGcgZmlsbD0iIzJlM2I0ZSI+PHBhdGggZD0iTTIxMi42NTEgMEg0Mi42N0MxOS4xMDcgMCAwIDE5LjEgMCA0Mi42N3YxNjkuOThjMCAyMy41NjkgMTkuMTA3IDQyLjY3IDQyLjY3IDQyLjY3aDE2OS45OGMyMy41NjkgMCA0Mi42Ny0xOS4xMDEgNDIuNjctNDIuNjdWNDIuNjdDMjU1LjMyNiAxOS4xMDEgMjM2LjIyNiAwIDIxMi42NSAwbS0zLjc0OCAxOTUuNDQ4YzAgNy40MzgtNi4wMjkgMTMuNDYtMTMuNDYxIDEzLjQ2SDU5LjkwOGMtNy40MzkgMC0xMy40NjctNi4wMjItMTMuNDY3LTEzLjQ2VjU5LjkwOGMwLTcuNDM5IDYuMDI4LTEzLjQ2NyAxMy40NjctMTMuNDY3aDEzNS41MzRjNy40MzIgMCAxMy40NiA2LjAyOCAxMy40NiAxMy40Njd6Ii8+PHBhdGggZD0iTTEwMC41NyAxNjIuNDhjLTQuMjcgMC03LjcyOS0zLjQ4Mi03LjcyOS03Ljc3di01NC4xYzAtNC4yODcgMy40NTgtNy43NjkgNy43MjktNy43NjloNTQuMThjNC4yODMgMCA3LjczIDMuNDgyIDcuNzMgNy43N3Y1NC4xYzAgNC4yODctMy40NDcgNy43NjgtNy43MyA3Ljc2OHoiLz48L2c+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGcgZmlsbD0iIzRhNWY3ZSI+PHBhdGggZD0iTTIxMi42NTEgMEg0Mi42N0MxOS4xMDcgMCAwIDE5LjEgMCA0Mi42N3YxNjkuOThjMCAyMy41NjkgMTkuMTA3IDQyLjY3IDQyLjY3IDQyLjY3aDE2OS45OGMyMy41NjkgMCA0Mi42Ny0xOS4xMDEgNDIuNjctNDIuNjdWNDIuNjdDMjU1LjMyNiAxOS4xMDEgMjM2LjIyNiAwIDIxMi42NSAwbS0zLjc0OCAxOTUuNDQ4YzAgNy40MzgtNi4wMjkgMTMuNDYtMTMuNDYxIDEzLjQ2SDU5LjkwOGMtNy40MzkgMC0xMy40NjctNi4wMjItMTMuNDY3LTEzLjQ2VjU5LjkwOGMwLTcuNDM5IDYuMDI4LTEzLjQ2NyAxMy40NjctMTMuNDY3aDEzNS41MzRjNy40MzIgMCAxMy40NiA2LjAyOCAxMy40NiAxMy40Njd6Ii8+PHBhdGggZD0iTTEwMC41NyAxNjIuNDhjLTQuMjcgMC03LjcyOS0zLjQ4Mi03LjcyOS03Ljc3di01NC4xYzAtNC4yODcgMy40NTgtNy43NjkgNy43MjktNy43NjloNTQuMThjNC4yODMgMCA3LjczIDMuNDgyIDcuNzMgNy43N3Y1NC4xYzAgNC4yODctMy40NDcgNy43NjgtNy43MyA3Ljc2OHoiLz48L2c+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNC4wMSAwQTQuMDEgNC4wMSAwIDAgMCAwIDQuMDF2MTUuOThjMCAyLjIxIDEuOCA0IDQuMDEgNC4wMWgxNS45OEMyMi4yIDI0IDI0IDIyLjIgMjQgMTkuOTlWNGE0LjAxIDQuMDEgMCAwIDAtNC4wMS00SDR6bTEuNjIgNC4zNmgxMi43NGMuNyAwIDEuMjYuNTcgMS4yNiAxLjI3djEyLjc0YzAgLjctLjU2IDEuMjctMS4yNiAxLjI3SDUuNjNjLS43IDAtMS4yNi0uNTctMS4yNi0xLjI3VjUuNjNhMS4yNyAxLjI3IDAgMCAxIDEuMjYtMS4yN20zLjgzIDQuMzVhLjczLjczIDAgMCAwLS43My43M3Y1LjA5YzAgLjQuMzIuNzIuNzIuNzJoNS4xYS43My43MyAwIDAgMCAuNzMtLjcyVjkuNDRhLjczLjczIDAgMCAwLS43My0uNzNoLTUuMVoiLz48L3N2Zz4K\") center / contain no-repeat";

export type SquareLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Square, brand colour #3E4348. */
export function SquareLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Square", style, ...props }: SquareLogoProps) {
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

export default SquareLogo;
