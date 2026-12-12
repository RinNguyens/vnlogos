// Mặt nạ Trò Xuân Phả line icon (Xuân Phả, Thọ Xuân · Thanh Hoá), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type MatNaXuanPhaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Mặt nạ Trò Xuân Phả". */
  title?: string;
};

/** Mặt nạ Trò Xuân Phả, Xuân Phả, Thọ Xuân · Thanh Hoá. Line icon on the 24 px grid. */
export function MatNaXuanPhaIcon({ size = 24, color, strokeWidth = 1.75, title = "Mặt nạ Trò Xuân Phả", ...props }: MatNaXuanPhaIconProps) {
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
      <path d="M13 4c3-0.8 6 1.6 6 5.6 0 4-2 7-4.4 7"/><path d="M7 3.6c3-1.4 6 0.6 6 5.6S11 17.4 8.6 17.4 3.6 13.8 4 9.4c0.2-3 1.2-5.2 3-5.8Z"/><path d="M5.8 8.8h1.6M9.6 8.8h1.6M6.6 13h3.2"/><path d="M7.4 15.8l0.8 2 0.8-2"/><path d="M15 20.8l6-5M17.4 22l4.6-3.8"/>
    </svg>
  );
}

export default MatNaXuanPhaIcon;
