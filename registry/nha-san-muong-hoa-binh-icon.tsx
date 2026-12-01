// Nhà sàn Mường line icon (Thung Nai, Cao Phong · Phú Thọ mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NhaSanMuongHoaBinhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nhà sàn Mường". */
  title?: string;
};

/** Nhà sàn Mường, Thung Nai, Cao Phong · Phú Thọ mới. Line icon on the 24 px grid. */
export function NhaSanMuongHoaBinhIcon({ size = 24, color, strokeWidth = 1.75, title = "Nhà sàn Mường", ...props }: NhaSanMuongHoaBinhIconProps) {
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
      <path d="M3 11c1-4 4.4-6.6 9-6.6s8 2.6 9 6.6c-6 .8-12 .8-18 0Z"/><path d="M5.4 11.4v3.6h13.2v-3.6"/><path d="M6.6 15v5.6M12 15v5.6M17.4 15v5.6"/><path d="M18.6 15l2.6 5.6"/><path d="M2.6 20.6h18.8"/>
    </svg>
  );
}

export default NhaSanMuongHoaBinhIcon;
