// Nhà trình tường Hà Nhì line icon (Y Tý · Bát Xát · Lào Cai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NhaTrinhTuongYTyIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nhà trình tường Hà Nhì". */
  title?: string;
};

/** Nhà trình tường Hà Nhì, Y Tý · Bát Xát · Lào Cai. Line icon on the 24 px grid. */
export function NhaTrinhTuongYTyIcon({ size = 24, color, strokeWidth = 1.75, title = "Nhà trình tường Hà Nhì", ...props }: NhaTrinhTuongYTyIconProps) {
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
      <path d="M2.6 13.2 9 5h6l6.4 8.2Z"/><path d="M5.4 13.2V20.6h13.2v-7.4"/><path d="M10.6 20.6v-4h2.8v4"/><path d="M2 20.6h20"/>
    </svg>
  );
}

export default NhaTrinhTuongYTyIcon;
