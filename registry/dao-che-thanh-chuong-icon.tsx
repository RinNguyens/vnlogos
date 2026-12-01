// Đảo chè Thanh Chương line icon (hồ Cầu Cau, Thanh Chương · Nghệ An), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DaoCheThanhChuongIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đảo chè Thanh Chương". */
  title?: string;
};

/** Đảo chè Thanh Chương, hồ Cầu Cau, Thanh Chương · Nghệ An. Line icon on the 24 px grid. */
export function DaoCheThanhChuongIcon({ size = 24, color, strokeWidth = 1.75, title = "Đảo chè Thanh Chương", ...props }: DaoCheThanhChuongIconProps) {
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
      <path d="M2.4 15c.6-4.4 6.6-4.4 7.2 0M8.6 15c.8-6 8.6-6 9.4 0M17.4 15c.4-3 4-3 4.4 0"/><path d="M4.4 15c.4-2.2 3-2.2 3.4 0M11 15c.6-3.6 4.2-3.6 4.8 0M12.4 15c.4-1.6 1.6-1.6 2 0"/><path d="M2 15h20"/><path d="M5 18.6h4M14.4 18.6h4.6"/><path d="M9.6 21h4.8l-.8 1h-3.2Z"/>
    </svg>
  );
}

export default DaoCheThanhChuongIcon;
