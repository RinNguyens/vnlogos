// Suối cá thần Cẩm Lương line icon (Cẩm Lương, Cẩm Thuỷ · Thanh Hoá), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type SuoiCaThanCamLuongIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Suối cá thần Cẩm Lương". */
  title?: string;
};

/** Suối cá thần Cẩm Lương, Cẩm Lương, Cẩm Thuỷ · Thanh Hoá. Line icon on the 24 px grid. */
export function SuoiCaThanCamLuongIcon({ size = 24, color, strokeWidth = 1.75, title = "Suối cá thần Cẩm Lương", ...props }: SuoiCaThanCamLuongIconProps) {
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
      <path d="M2 12c1-5 5-8.4 10-8.4S21 7 22 12"/><path d="M9 12v-1.4a3 3 0 0 1 6 0V12"/><path d="M9 12l-5 10M15 12l5 10"/><path d="M11 15.2c.6-1 1.6-1 2 0-.4 1-1.4 1-2 0ZM9.6 19c.6-1 1.6-1 2 0-.4 1-1.4 1-2 0ZM12.8 18.4c.6-1 1.6-1 2 0-.4 1-1.4 1-2 0Z"/>
    </svg>
  );
}

export default SuoiCaThanCamLuongIcon;
