// Thái Miếu nhà Trần line icon (An Sinh, Đông Triều · Quảng Ninh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThaiMieuNhaTranDongTrieuIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Thái Miếu nhà Trần". */
  title?: string;
};

/** Thái Miếu nhà Trần, An Sinh, Đông Triều · Quảng Ninh. Line icon on the 24 px grid. */
export function ThaiMieuNhaTranDongTrieuIcon({ size = 24, color, strokeWidth = 1.75, title = "Thái Miếu nhà Trần", ...props }: ThaiMieuNhaTranDongTrieuIconProps) {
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
      <path d="M6.4 9.6c1.4 0 2.4-1 3-2.4h5.2c.6 1.4 1.6 2.4 3 2.4Z"/><path d="M8 9.6v3.4h8V9.6"/><path d="M4 21v-6.6M9 21v-7.8M15 21v-7.8M20 21v-6.6"/><path d="M3.4 14.4 4 13l.6 1.4M8.4 13.2 9 11.8l.6 1.4M14.4 13.2l.6-1.4.6 1.4M19.4 14.4l.6-1.4.6 1.4"/><path d="M2 21h20"/>
    </svg>
  );
}

export default ThaiMieuNhaTranDongTrieuIcon;
