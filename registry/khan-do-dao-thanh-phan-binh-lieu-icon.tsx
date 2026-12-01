// Khăn đỏ Dao Thanh Phán line icon (Đồng Văn, Hoành Mô (Bình Liêu) · Quảng Ninh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type KhanDoDaoThanhPhanBinhLieuIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Khăn đỏ Dao Thanh Phán". */
  title?: string;
};

/** Khăn đỏ Dao Thanh Phán, Đồng Văn, Hoành Mô (Bình Liêu) · Quảng Ninh. Line icon on the 24 px grid. */
export function KhanDoDaoThanhPhanBinhLieuIcon({ size = 24, color, strokeWidth = 1.75, title = "Khăn đỏ Dao Thanh Phán", ...props }: KhanDoDaoThanhPhanBinhLieuIconProps) {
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
      <path d="M4.4 14.4C4 9.4 6 5.4 10.6 5c4.6.4 6.6 4.4 6.2 9.4Z"/><path d="M4.4 12.4h12.4"/><path d="M6 14.4c-.6 1.6-.8 3-.4 4.6M15.2 14.4c.6 1.6.8 3 .4 4.6"/><path d="M10.6 14.4V18M7.4 21h6.4"/><rect x="18.2" y="15" width="3.6" height="5" rx=".6"/>
    </svg>
  );
}

export default KhanDoDaoThanhPhanBinhLieuIcon;
