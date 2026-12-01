// Cửu phẩm liên hoa line icon (Chùa Bút Tháp, Thuận Thành · Bắc Ninh mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CuuPhamLienHoaButThapIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cửu phẩm liên hoa". */
  title?: string;
};

/** Cửu phẩm liên hoa, Chùa Bút Tháp, Thuận Thành · Bắc Ninh mới. Line icon on the 24 px grid. */
export function CuuPhamLienHoaButThapIcon({ size = 24, color, strokeWidth = 1.75, title = "Cửu phẩm liên hoa", ...props }: CuuPhamLienHoaButThapIconProps) {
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
      <path d="M6.6 20.4h10.8"/><path d="M7.4 20.4c-.4-1.6.6-2.4 1.6-2.4h6c1 0 2 .8 1.6 2.4"/><path d="M8 18v-2.6h8V18M8.6 15.4v-2.6h6.8v2.6M9.2 12.8v-2.6h5.6v2.6M9.8 10.2V7.6h4.4v2.6M10.4 7.6V5.4h3.2v2.2"/><path d="M12 5.4V2.6"/>
    </svg>
  );
}

export default CuuPhamLienHoaButThapIcon;
