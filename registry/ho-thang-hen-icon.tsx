// Hồ Thang Hen line icon (Quốc Toản · Quảng Hoà cũ · Cao Bằng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HoThangHenIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hồ Thang Hen". */
  title?: string;
};

/** Hồ Thang Hen, Quốc Toản · Quảng Hoà cũ · Cao Bằng. Line icon on the 24 px grid. */
export function HoThangHenIcon({ size = 24, color, strokeWidth = 1.75, title = "Hồ Thang Hen", ...props }: HoThangHenIconProps) {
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
      <path d="M2 12.4c1.4-4.4 3.2-7 5-7s3.6 2.6 5 7"/><path d="M13.6 11c.8-2.6 2-4 3.2-4s2.4 1.4 3.2 4"/><path d="M19.4 12.4c.4-1 .8-1.6 1.4-1.6.4 0 .8.4 1.2 1.2"/><path d="M2.6 15.4c2.4-1 5.4-.6 7.6.4 2.4 1 5.2 1 7.4-.2 1.6-.8 3.6 0 3.4 1.6-.4 2.2-4.4 3.6-8.6 3.6-4.4 0-8.4-1-9.6-2.6-.6-1 .2-2.4-.2-2.8Z"/><path d="M14.4 17.6h3"/>
    </svg>
  );
}

export default HoThangHenIcon;
