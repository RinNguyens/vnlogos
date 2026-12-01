// Bàu Sấu Cát Tiên line icon (Nam Cát Tiên, Tân Phú cũ · Đồng Nai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BauSauCatTienIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Bàu Sấu Cát Tiên". */
  title?: string;
};

/** Bàu Sấu Cát Tiên, Nam Cát Tiên, Tân Phú cũ · Đồng Nai. Line icon on the 24 px grid. */
export function BauSauCatTienIcon({ size = 24, color, strokeWidth = 1.75, title = "Bàu Sấu Cát Tiên", ...props }: BauSauCatTienIconProps) {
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
      <ellipse cx="12" cy="15" rx="9.5" ry="5"/><path d="M6 15c2-1.5 5-2 8-1.3l3 .3c1 0 1.5.5 1.5 1-2 .8-6 .8-8.5.5-1.6-.2-3-.2-4 -.5Z"/><path d="M5 9V5M3.5 9l1.5-2M19 9V4.5"/>
    </svg>
  );
}

export default BauSauCatTienIcon;
