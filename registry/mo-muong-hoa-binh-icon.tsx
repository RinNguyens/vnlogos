// Mo Mường line icon (Tân Lạc, Lạc Sơn, Cao Phong, Kim Bôi · Phú Thọ mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type MoMuongHoaBinhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Mo Mường". */
  title?: string;
};

/** Mo Mường, Tân Lạc, Lạc Sơn, Cao Phong, Kim Bôi · Phú Thọ mới. Line icon on the 24 px grid. */
export function MoMuongHoaBinhIcon({ size = 24, color, strokeWidth = 1.75, title = "Mo Mường", ...props }: MoMuongHoaBinhIconProps) {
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
      <path d="M12 2.4v2.8"/><path d="M6.6 9.4C8 7 10 5.6 12 5.2c2 .4 4 1.8 5.4 4.2l-1 .6C15 8 13.6 7 12 6.8 10.4 7 9 8 7.6 10Z"/><path d="M3.6 20.4 6.4 12l2.8 8.4Z"/><path d="M13 14.4h7.4l-.6 6h-6.2Z"/><path d="M14.2 14.4c0-2 1-3.2 2.4-3.2S19 12.4 19 14.4"/>
    </svg>
  );
}

export default MoMuongHoaBinhIcon;
