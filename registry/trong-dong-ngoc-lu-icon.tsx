// Trống đồng Ngọc Lũ line icon (Lý Nhân · Ninh Bình mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type TrongDongNgocLuIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Trống đồng Ngọc Lũ". */
  title?: string;
};

/** Trống đồng Ngọc Lũ, Lý Nhân · Ninh Bình mới. Line icon on the 24 px grid. */
export function TrongDongNgocLuIcon({ size = 24, color, strokeWidth = 1.75, title = "Trống đồng Ngọc Lũ", ...props }: TrongDongNgocLuIconProps) {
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
      <ellipse cx="12" cy="6.8" rx="8.5" ry="2.8"/><ellipse cx="12" cy="6.8" rx="3.6" ry="1.1"/><path d="M3.5 6.8c-.8 1.6-.4 3.4 1.2 4.8V16c-.3 1.2-.8 2-1.2 3h17c-.4-1-.9-1.8-1.2-3v-4.4c1.6-1.4 2-3.2 1.2-4.8"/><path d="M4.7 11.6c3 1.2 11.6 1.2 14.6 0"/>
    </svg>
  );
}

export default TrongDongNgocLuIcon;
