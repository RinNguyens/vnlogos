// HeroUI logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTYuMzUzIDBoMTEuMjk0QTYuMzUzIDYuMzUzIDAgMCAxIDI0IDYuMzUzdjExLjI5NEE2LjM1MyA2LjM1MyAwIDAgMSAxNy42NDcgMjRINi4zNTNBNi4zNTMgNi4zNTMgMCAwIDEgMCAxNy42NDdWNi4zNTNBNi4zNTMgNi4zNTMgMCAwIDEgNi4zNTMgMG03Ljc1NSA2LjkxM2gtLjkzM3Y2LjcwMmEyLjkgMi45IDAgMCAxLS4zNjIgMS40NWMtLjI0LjQyNC0uNTk2Ljc3LTEuMDI1IDFxLS42NjQuMzY2LTEuNTUzLjM2NS0uODg4IDAtMS41NS0uMzY0YTIuNiAyLjYgMCAwIDEtMS4wMjQtMSAyLjg3IDIuODcgMCAwIDEtLjM2NS0xLjQ1VjYuOTEyaC0uOTMzdjYuNzY3YTMuNTYgMy41NiAwIDAgMCAuNDg5IDEuODYyYy4zMjcuNTQ3Ljc5OC45OTQgMS4zNjIgMS4yOTJxLjg3My40NzQgMi4wMjEuNDc0IDEuMTU0IDAgMi4wMjQtLjQ3MWEzLjQ3IDMuNDcgMCAwIDAgMS4zNi0xLjI5M2MuMzMtLjU2NS41LTEuMjEuNDktMS44NjR6bTMuNjQ4IDEwLjIyVjYuOTE0aC0uOTMzdjEwLjIyaC45MzNaIi8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTYuMzUzIDBoMTEuMjk0QTYuMzUzIDYuMzUzIDAgMCAxIDI0IDYuMzUzdjExLjI5NEE2LjM1MyA2LjM1MyAwIDAgMSAxNy42NDcgMjRINi4zNTNBNi4zNTMgNi4zNTMgMCAwIDEgMCAxNy42NDdWNi4zNTNBNi4zNTMgNi4zNTMgMCAwIDEgNi4zNTMgMG03Ljc1NSA2LjkxM2gtLjkzM3Y2LjcwMmEyLjkgMi45IDAgMCAxLS4zNjIgMS40NWMtLjI0LjQyNC0uNTk2Ljc3LTEuMDI1IDFxLS42NjQuMzY2LTEuNTUzLjM2NS0uODg4IDAtMS41NS0uMzY0YTIuNiAyLjYgMCAwIDEtMS4wMjQtMSAyLjg3IDIuODcgMCAwIDEtLjM2NS0xLjQ1VjYuOTEyaC0uOTMzdjYuNzY3YTMuNTYgMy41NiAwIDAgMCAuNDg5IDEuODYyYy4zMjcuNTQ3Ljc5OC45OTQgMS4zNjIgMS4yOTJxLjg3My40NzQgMi4wMjEuNDc0IDEuMTU0IDAgMi4wMjQtLjQ3MWEzLjQ3IDMuNDcgMCAwIDAgMS4zNi0xLjI5M2MuMzMtLjU2NS41LTEuMjEuNDktMS44NjR6bTMuNjQ4IDEwLjIyVjYuOTE0aC0uOTMzdjEwLjIyaC45MzNaIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNi4zNTMgMGgxMS4yOTRBNi4zNTMgNi4zNTMgMCAwIDEgMjQgNi4zNTN2MTEuMjk0QTYuMzUzIDYuMzUzIDAgMCAxIDE3LjY0NyAyNEg2LjM1M0E2LjM1MyA2LjM1MyAwIDAgMSAwIDE3LjY0N1Y2LjM1M0E2LjM1MyA2LjM1MyAwIDAgMSA2LjM1MyAwbTcuNzU1IDYuOTEzaC0uOTMzdjYuNzAyYTIuOSAyLjkgMCAwIDEtLjM2MiAxLjQ1Yy0uMjQuNDI0LS41OTYuNzctMS4wMjUgMXEtLjY2NC4zNjYtMS41NTMuMzY1LS44ODggMC0xLjU1LS4zNjRhMi42IDIuNiAwIDAgMS0xLjAyNC0xIDIuODcgMi44NyAwIDAgMS0uMzY1LTEuNDVWNi45MTJoLS45MzN2Ni43NjdhMy41NiAzLjU2IDAgMCAwIC40ODkgMS44NjJjLjMyNy41NDcuNzk4Ljk5NCAxLjM2MiAxLjI5MnEuODczLjQ3NCAyLjAyMS40NzQgMS4xNTQgMCAyLjAyNC0uNDcxYTMuNDcgMy40NyAwIDAgMCAxLjM2LTEuMjkzYy4zMy0uNTY1LjUtMS4yMS40OS0xLjg2NHptMy42NDggMTAuMjJWNi45MTRoLS45MzN2MTAuMjJoLjkzM1oiLz48L3N2Zz4K\") center / contain no-repeat";

export type HerouiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** HeroUI, brand colour #000000. */
export function HerouiLogo({ size = 48, variant = "icon", color = "currentColor", alt = "HeroUI", style, ...props }: HerouiLogoProps) {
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

export default HerouiLogo;
