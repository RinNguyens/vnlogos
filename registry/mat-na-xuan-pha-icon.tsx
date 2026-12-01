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
      <path d="M13 4.6c3-.8 6 1.6 6 5.6 0 4-2 7-4.4 7"/><path d="M7 4.2c3-1.4 6 .6 6 5.6S11 18 8.6 18 3.6 14.4 4 10c.2-3 1.2-5.2 3-5.8Z"/><path d="M5.8 9.4h1.6M9.6 9.4h1.6M6.6 13.6h3.2"/><path d="M7.4 16.4l.8 2 .8-2"/><path d="M15 21.4l6-5M17.4 22.6l4.6-3.8"/>
    </svg>
  );
}

export default MatNaXuanPhaIcon;
