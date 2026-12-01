// Thổ cẩm Hrê Làng Teng line icon (Ba Tơ cũ · Quảng Ngãi), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThoCamHreLangTengIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Thổ cẩm Hrê Làng Teng". */
  title?: string;
};

/** Thổ cẩm Hrê Làng Teng, Ba Tơ cũ · Quảng Ngãi. Line icon on the 24 px grid. */
export function ThoCamHreLangTengIcon({ size = 24, color, strokeWidth = 1.75, title = "Thổ cẩm Hrê Làng Teng", ...props }: ThoCamHreLangTengIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      color={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label={title}
      {...props}
    >
      <title>{title}</title>
      <path d="M3 3h18"/><path d="M6 3.6V18h12V3.6"/><path d="M6 7h12M6 11h12M6 15h12"/><path d="M8 20v1.4M12 18v3M16 20v1.4"/>
    </svg>
  );
}

export default ThoCamHreLangTengIcon;
