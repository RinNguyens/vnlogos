// Ruộng muối Hòn Khói line icon (Ninh Hoà · Khánh Hoà), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type RuongMuoiHonKhoiIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Ruộng muối Hòn Khói". */
  title?: string;
};

/** Ruộng muối Hòn Khói, Ninh Hoà · Khánh Hoà. Line icon on the 24 px grid. */
export function RuongMuoiHonKhoiIcon({ size = 24, color, strokeWidth = 1.75, title = "Ruộng muối Hòn Khói", ...props }: RuongMuoiHonKhoiIconProps) {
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
      <path d="M2 8h20"/><path d="M3 10.6h7v3H3ZM12.6 10.6H21v3h-8.4Z"/><path d="M9 21c1.6-3.6 3-5.4 4.8-6 1.8.6 3.2 2.4 4.8 6Z"/><path d="M3 21l3.6-6.6"/><path d="M2 20h3.4"/>
    </svg>
  );
}

export default RuongMuoiHonKhoiIcon;
