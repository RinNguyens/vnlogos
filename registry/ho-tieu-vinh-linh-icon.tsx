// Hồ tiêu Vĩnh Linh line icon (Vĩnh Linh cũ · Quảng Trị), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HoTieuVinhLinhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hồ tiêu Vĩnh Linh". */
  title?: string;
};

/** Hồ tiêu Vĩnh Linh, Vĩnh Linh cũ · Quảng Trị. Line icon on the 24 px grid. */
export function HoTieuVinhLinhIcon({ size = 24, color, strokeWidth = 1.75, title = "Hồ tiêu Vĩnh Linh", ...props }: HoTieuVinhLinhIconProps) {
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
      <path d="M5 3v18"/><path d="M5 6c4 0 8 2 11 4"/><path d="M12 8v10M16 10v8"/><path d="M11 11h2M11 14h2M11 17h2M15 13h2M15 16h2"/><path d="M6 9c2-2 4-2 5 0-1 2-3 2-5 0Z"/>
    </svg>
  );
}

export default HoTieuVinhLinhIcon;
