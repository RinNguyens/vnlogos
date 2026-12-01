// Nhà sàn Thái xứ Thanh line icon (bản Hiêu, Bá Thước · Thanh Hoá), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NhaSanThaiThanhHoaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nhà sàn Thái xứ Thanh". */
  title?: string;
};

/** Nhà sàn Thái xứ Thanh, bản Hiêu, Bá Thước · Thanh Hoá. Line icon on the 24 px grid. */
export function NhaSanThaiThanhHoaIcon({ size = 24, color, strokeWidth = 1.75, title = "Nhà sàn Thái xứ Thanh", ...props }: NhaSanThaiThanhHoaIconProps) {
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
      <path d="M2.4 11c0-4.6 4.4-7.4 9.6-7.4s9.6 2.8 9.6 7.4c-3-1-16.2-1-19.2 0Z"/><path d="M5.6 10.6V14h12.8v-3.4"/><path d="M4 14h16"/><path d="M6.4 14v6M10 14v6M14 14v6M17.6 14v6"/><path d="M18.4 14l3 6"/><path d="M2 20h20"/>
    </svg>
  );
}

export default NhaSanThaiThanhHoaIcon;
