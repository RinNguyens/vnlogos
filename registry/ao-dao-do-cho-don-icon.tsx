// Áo Dao Đỏ Chợ Đồn line icon (Bản Cuôn · Ngọc Phái · Thái Nguyên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type AoDaoDoChoDonIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Áo Dao Đỏ Chợ Đồn". */
  title?: string;
};

/** Áo Dao Đỏ Chợ Đồn, Bản Cuôn · Ngọc Phái · Thái Nguyên. Line icon on the 24 px grid. */
export function AoDaoDoChoDonIcon({ size = 24, color, strokeWidth = 1.75, title = "Áo Dao Đỏ Chợ Đồn", ...props }: AoDaoDoChoDonIconProps) {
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
      <path d="M3.6 3.6h16.8"/><path d="M9.4 5.4c1.6.6 3.6.6 5.2 0l4.6 2.2 1.6 4.4-2.4.6-1.2-2.6V21H6.8V10l-1.2 2.6-2.4-.6 1.6-4.4Z"/><path d="M12 8.8V21"/><circle cx="9.4" cy="6.8" r=".9"/><circle cx="10.6" cy="8.6" r=".9"/><circle cx="13.4" cy="8.6" r=".9"/><circle cx="14.6" cy="6.8" r=".9"/><path d="M15 14.4l1.4 2.6h-2.8Z"/>
    </svg>
  );
}

export default AoDaoDoChoDonIcon;
