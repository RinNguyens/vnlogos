// Nhà thờ gỗ Kon Tum line icon (Thành phố Kon Tum cũ · Quảng Ngãi), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NhaThoGoKonTumIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nhà thờ gỗ Kon Tum". */
  title?: string;
};

/** Nhà thờ gỗ Kon Tum, Thành phố Kon Tum cũ · Quảng Ngãi. Line icon on the 24 px grid. */
export function NhaThoGoKonTumIcon({ size = 24, color, strokeWidth = 1.75, title = "Nhà thờ gỗ Kon Tum", ...props }: NhaThoGoKonTumIconProps) {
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
      <path d="M2 21h20"/><path d="M3 21v-6l4-1.4v7.4M21 21v-6l-4-1.4v7.4"/><path d="M7 21V12h10v9"/><path d="M9 12V9h6v3"/><path d="M10 9V6.6h4V9"/><path d="M12 6.6V3M10.6 4.4h2.8"/><path d="M10.6 21v-3a1.4 1.4 0 0 1 2.8 0v3"/>
    </svg>
  );
}

export default NhaThoGoKonTumIcon;
