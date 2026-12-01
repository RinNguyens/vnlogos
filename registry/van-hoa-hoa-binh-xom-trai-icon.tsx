// Văn hoá Hoà Bình line icon (Hang Xóm Trại, Lạc Sơn · Phú Thọ mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type VanHoaHoaBinhXomTraiIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Văn hoá Hoà Bình". */
  title?: string;
};

/** Văn hoá Hoà Bình, Hang Xóm Trại, Lạc Sơn · Phú Thọ mới. Line icon on the 24 px grid. */
export function VanHoaHoaBinhXomTraiIcon({ size = 24, color, strokeWidth = 1.75, title = "Văn hoá Hoà Bình", ...props }: VanHoaHoaBinhXomTraiIconProps) {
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
      <path d="M3.4 15.4C2.8 11.2 6.4 6.8 11.6 6c5-.8 9.2 1.8 9.2 5.6 0 4.2-4 7.6-9 8-4 .4-7.8-1-8.4-4.2Z"/><path d="M8.2 7.6l2.4 4.6-6.4 1.6M10.6 12.2l4-5.8M10.6 12.2l3.4 7.2"/><path d="M2 21.4h20"/>
    </svg>
  );
}

export default VanHoaHoaBinhXomTraiIcon;
