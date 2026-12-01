// Nhà thờ Mằng Lăng line icon (Tuy An · Đắk Lắk), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NhaThoMangLangIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nhà thờ Mằng Lăng". */
  title?: string;
};

/** Nhà thờ Mằng Lăng, Tuy An · Đắk Lắk. Line icon on the 24 px grid. */
export function NhaThoMangLangIcon({ size = 24, color, strokeWidth = 1.75, title = "Nhà thờ Mằng Lăng", ...props }: NhaThoMangLangIconProps) {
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
      <path d="M8.6 21v-9.4L12 8.4l3.4 3.2V21"/><path d="M12 8.4V5.6M10.8 6.6h2.4"/><path d="M4 21V12h4.6v9M15.4 21V12H20v9"/><path d="M3.6 12l2.7-8.4L9 12M15 12l2.7-8.4 2.7 8.4"/><path d="M11 21v-3a1 1 0 0 1 2 0v3"/><path d="M2 21h20"/>
    </svg>
  );
}

export default NhaThoMangLangIcon;
