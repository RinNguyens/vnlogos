// Tranh Đông Hồ line icon (Đông Khê, Thuận Thành · Bắc Ninh mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type TranhDongHoThuanThanhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Tranh Đông Hồ". */
  title?: string;
};

/** Tranh Đông Hồ, Đông Khê, Thuận Thành · Bắc Ninh mới. Line icon on the 24 px grid. */
export function TranhDongHoThuanThanhIcon({ size = 24, color, strokeWidth = 1.75, title = "Tranh Đông Hồ", ...props }: TranhDongHoThuanThanhIconProps) {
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
      <rect x="9.4" y="3" width="11.4" height="15" rx=".6"/><path d="M11.6 15.6c2-2 4.6-4.6 7-7.6"/><circle cx="13.6" cy="14.4" r="1.2"/><path d="M14.6 7.4c.6-1 2.2-1 2.8 0l1 .2-.8.6c-.6.8-2 .8-3-.8Z"/><path d="M3.2 7.4l5-1.2 2.6 11.6-5 1.2Z"/><circle cx="4.6" cy="21" r="1"/><circle cx="8" cy="21" r="1"/>
    </svg>
  );
}

export default TranhDongHoThuanThanhIcon;
