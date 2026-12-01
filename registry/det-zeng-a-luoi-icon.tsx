// Dệt Zèng A Lưới line icon (A Lưới cũ · Huế), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DetZengALuoiIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Dệt Zèng A Lưới". */
  title?: string;
};

/** Dệt Zèng A Lưới, A Lưới cũ · Huế. Line icon on the 24 px grid. */
export function DetZengALuoiIcon({ size = 24, color, strokeWidth = 1.75, title = "Dệt Zèng A Lưới", ...props }: DetZengALuoiIconProps) {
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
      <path d="M3 4h18"/><path d="M6 4.6V18h12V4.6"/><path d="M6 7.4h12M6 15.4h12"/><path d="M12 9.4l2 2-2 2-2-2Z"/><path d="M8 20v1.4M12 18v3M16 20v1.4"/>
    </svg>
  );
}

export default DetZengALuoiIcon;
