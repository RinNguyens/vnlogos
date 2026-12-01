// Hoa hồi Lạng Sơn line icon (Văn Quan · Bình Gia · Văn Lãng · Lạng Sơn), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HoaHoiLangSonIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hoa hồi Lạng Sơn". */
  title?: string;
};

/** Hoa hồi Lạng Sơn, Văn Quan · Bình Gia · Văn Lãng · Lạng Sơn. Line icon on the 24 px grid. */
export function HoaHoiLangSonIcon({ size = 24, color, strokeWidth = 1.75, title = "Hoa hồi Lạng Sơn", ...props }: HoaHoiLangSonIconProps) {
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
      <path d="M14.9 11.3L21.2 13.9L14.4 13.7 M14.5 13.6L17.2 19.8L12.5 15.0 M12.7 14.9L10.1 21.2L10.3 14.4 M10.4 14.5L4.2 17.2L9.0 12.5 M9.1 12.7L2.8 10.1L9.6 10.3 M9.5 10.4L6.8 4.2L11.5 9.0 M11.3 9.1L13.9 2.8L13.7 9.6 M13.6 9.5L19.8 6.8L15.0 11.5"/><circle cx="12" cy="12" r="1.6"/>
    </svg>
  );
}

export default HoaHoiLangSonIcon;
