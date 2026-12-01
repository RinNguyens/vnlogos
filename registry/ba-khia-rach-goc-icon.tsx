// Ba khía muối Rạch Gốc line icon (Rạch Gốc · Ngọc Hiển · Cà Mau), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BaKhiaRachGocIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Ba khía muối Rạch Gốc". */
  title?: string;
};

/** Ba khía muối Rạch Gốc, Rạch Gốc · Ngọc Hiển · Cà Mau. Line icon on the 24 px grid. */
export function BaKhiaRachGocIcon({ size = 24, color, strokeWidth = 1.75, title = "Ba khía muối Rạch Gốc", ...props }: BaKhiaRachGocIconProps) {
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
      <path d="M5 12c-1.4 1.6-1.8 4.4-1.2 6.4C4.6 20.6 7.6 21.6 12 21.6s7.4-1 8.2-3.2c.6-2 .2-4.8-1.2-6.4"/><path d="M4.6 12h14.8"/><path d="M8.4 9.6c0-1.8 7.2-1.8 7.2 0Z"/><path d="M9 8.6 6.4 4.4l2.6 1M15 8.6l2.6-4.2-2.6 1"/>
    </svg>
  );
}

export default BaKhiaRachGocIcon;
