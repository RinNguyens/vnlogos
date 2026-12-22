// Hedera logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4MCA4MCI+PHBhdGggZD0iTTI4LjQgMzdoMjMuMXY1LjhIMjguNHoiLz48cGF0aCBkPSJNMzkuOS41QzE4LjEuNS41IDE4LjIuNSA0MFMxOC4yIDc5LjUgNDAgNzkuNSA3OS41IDYxLjggNzkuNSA0MCA2MS43LjUgMzkuOS41bTE2LjkgNTcuNmgtNS4yVjQ2LjlIMjguNXYxMS4yaC01LjNWMjEuOWg1LjN2MTAuOWgyMy4xVjIxLjloNS4yeiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4MCA4MCI+PGcgaWQ9ImhlZGVyYS1tYXJrIiBmaWxsPSIjRkZGRkZGIj48cmVjdCB4PSIyOC40IiB5PSIzNyIgd2lkdGg9IjIzLjEiIGhlaWdodD0iNS44Ii8+IDxwYXRoIGQ9Ik0zOS45LjVDMTguMS41LjUsMTguMi41LDQwczE3LjcsMzkuNSwzOS41LDM5LjUsMzkuNS0xNy43LDM5LjUtMzkuNVM2MS43LjUsMzkuOS41Wk01Ni44LDU4LjFoLTUuMnYtMTEuMmgtMjMuMXYxMS4yaC01LjNWMjEuOWg1LjN2MTAuOWgyMy4xdi0xMC45aDUuMnYzNi4yWiIvPjwvZz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4MCA4MCI+PGcgaWQ9ImhlZGVyYS1tYXJrIiBmaWxsPSJjdXJyZW50Q29sb3IiPjxyZWN0IHg9IjI4LjQiIHk9IjM3IiB3aWR0aD0iMjMuMSIgaGVpZ2h0PSI1LjgiLz4gPHBhdGggZD0iTTM5LjkuNUMxOC4xLjUuNSwxOC4yLjUsNDBzMTcuNywzOS41LDM5LjUsMzkuNSwzOS41LTE3LjcsMzkuNS0zOS41UzYxLjcuNSwzOS45LjVaTTU2LjgsNTguMWgtNS4ydi0xMS4yaC0yMy4xdjExLjJoLTUuM1YyMS45aDUuM3YxMC45aDIzLjF2LTEwLjloNS4ydjM2LjJaIi8+PC9nPjwvc3ZnPgo=\") center / contain no-repeat";

export type HederaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Hedera, brand colour #000000. */
export function HederaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Hedera", style, ...props }: HederaLogoProps) {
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

export default HederaLogo;
