// Nhà trình tường line icon (Bản Khiếng · Pò Cại · Lạng Sơn), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NhaTrinhTuongLangSonIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nhà trình tường". */
  title?: string;
};

/** Nhà trình tường, Bản Khiếng · Pò Cại · Lạng Sơn. Line icon on the 24 px grid. */
export function NhaTrinhTuongLangSonIcon({ size = 24, color, strokeWidth = 1.75, title = "Nhà trình tường", ...props }: NhaTrinhTuongLangSonIconProps) {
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
      <path d="M2.4 10.4 5.6 6h12.8l3.2 4.4Z"/><path d="M4.6 10.4V20h14.8v-9.6"/><path d="M4.6 13.2h14.8M4.6 16.6h5.6M13.8 16.6h5.6"/><path d="M10.2 20v-4.4h3.6V20"/><path d="M2 20h20"/>
    </svg>
  );
}

export default NhaTrinhTuongLangSonIcon;
