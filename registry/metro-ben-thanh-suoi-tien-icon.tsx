// Metro Bến Thành – Suối Tiên line icon (Bến Thành – Thủ Đức · TP. Hồ Chí Minh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type MetroBenThanhSuoiTienIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Metro Bến Thành – Suối Tiên". */
  title?: string;
};

/** Metro Bến Thành – Suối Tiên, Bến Thành – Thủ Đức · TP. Hồ Chí Minh. Line icon on the 24 px grid. */
export function MetroBenThanhSuoiTienIcon({ size = 24, color, strokeWidth = 1.75, title = "Metro Bến Thành – Suối Tiên", ...props }: MetroBenThanhSuoiTienIconProps) {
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
      <path d="M2.5 14V8h13.5l5 3.5V14Z"/><path d="M5 10.5h2.5M9.5 10.5H12"/><path d="M2.5 12h18"/><path d="M2 17h20"/><path d="M7 17v4M17 17v4"/>
    </svg>
  );
}

export default MetroBenThanhSuoiTienIcon;
