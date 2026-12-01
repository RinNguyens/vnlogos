// Thổ cẩm Chăm Châu Phong line icon (Châu Phong · Tân Châu · An Giang), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThoCamChamChauPhongIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Thổ cẩm Chăm Châu Phong". */
  title?: string;
};

/** Thổ cẩm Chăm Châu Phong, Châu Phong · Tân Châu · An Giang. Line icon on the 24 px grid. */
export function ThoCamChamChauPhongIcon({ size = 24, color, strokeWidth = 1.75, title = "Thổ cẩm Chăm Châu Phong", ...props }: ThoCamChamChauPhongIconProps) {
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
      <path d="M4 21V3M20 21V3"/><path d="M3 4h18M3 18h18"/><path d="M7 7h10v9H7Z"/><path d="M7 10h10M7 13h10"/><path d="M9.5 11.5l1 -1 1 1 -1 1Z"/><path d="M13 11.5l1-1 1 1-1 1Z"/>
    </svg>
  );
}

export default ThoCamChamChauPhongIcon;
