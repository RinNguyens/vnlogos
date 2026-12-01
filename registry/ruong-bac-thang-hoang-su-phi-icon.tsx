// Ruộng bậc thang Hoàng Su Phì line icon (Hoàng Su Phì · Tuyên Quang), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type RuongBacThangHoangSuPhiIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Ruộng bậc thang Hoàng Su Phì". */
  title?: string;
};

/** Ruộng bậc thang Hoàng Su Phì, Hoàng Su Phì · Tuyên Quang. Line icon on the 24 px grid. */
export function RuongBacThangHoangSuPhiIcon({ size = 24, color, strokeWidth = 1.75, title = "Ruộng bậc thang Hoàng Su Phì", ...props }: RuongBacThangHoangSuPhiIconProps) {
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
      <path d="M2 9.4c3.4-3.4 7.6-4.6 11.6-3"/><path d="M2 13.4c4.6-4.6 10.4-5.6 16-2.8"/><path d="M2 17.4c5.6-5.4 13.4-6.6 20-3.4"/><path d="M5.4 21c5-4.2 11-5.2 16.6-3"/><path d="M15.6 5.6h3.6V3.4h-3.6Z"/><path d="M14.8 3.6l2.6-1.6 2.6 1.6"/>
    </svg>
  );
}

export default RuongBacThangHoangSuPhiIcon;
