// Làng đá Khuổi Ky line icon (Đàm Thuỷ · Trùng Khánh cũ · Cao Bằng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type LangDaKhuoiKyIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Làng đá Khuổi Ky". */
  title?: string;
};

/** Làng đá Khuổi Ky, Đàm Thuỷ · Trùng Khánh cũ · Cao Bằng. Line icon on the 24 px grid. */
export function LangDaKhuoiKyIcon({ size = 24, color, strokeWidth = 1.75, title = "Làng đá Khuổi Ky", ...props }: LangDaKhuoiKyIconProps) {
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
      <path d="M2.6 10.2 5.8 5h12.4l3.2 5.2Z"/><path d="M4.6 10.2V20h14.8v-9.8"/><path d="M4.6 14.2h14.8"/><path d="M10.4 20v-3.6h3.2V20"/><path d="M6.8 11.6h2.6v1.4H6.8Z"/><path d="M13.6 12h3.4M15 16.4h2.8M6.6 17.6h2"/><path d="M2 20h20"/>
    </svg>
  );
}

export default LangDaKhuoiKyIcon;
