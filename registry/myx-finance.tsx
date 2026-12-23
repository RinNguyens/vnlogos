// MYX Finance logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjMTAxMTE1IiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNNDEuNiA2OS4yYy0uMS4zIDMuOSA0LjQgMTQuNyAxNS4yTDcxIDk5LjJoNDBsNC00IDQuMy00LjZjLjItLjQtMy43LTQuNS0xOC0xOC44bC0zLTNINzBjLTI1LjcgMC0yOC4zIDAtMjguNC40bTcyLjMgMzguNS01NS42IDU1LjlhMjQ5IDI0OSAwIDAgMC0xNi43IDE3LjNjLjEuMyAyLjguMyAyOC40LjNoMjguMmwzOS4yLTM5LjNjNzIuOC03MyA3Mi4yLTcyLjMgNzItNzIuNy0uMS0uNC0yLjctLjUtMjguNS0uNWgtMjguMnptMjIuNyA0Ni41LTQuOCA1Yy0uNC44LjYgMS45IDExLjMgMTIuNWw5LjYgOS42SDE4MWMyNS43IDAgMjguMyAwIDI4LjQtLjUuMS0uMi00LTQuNi0xNS4zLTE1LjhsLTE1LjUtMTUuNWgtMzcuNXoiLz48L3N2Zz4K";

export type MyxFinanceLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** MYX Finance, brand colour #101115. */
export function MyxFinanceLogo({ size = 48, alt = "MYX Finance", style, ...props }: MyxFinanceLogoProps) {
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

export default MyxFinanceLogo;
