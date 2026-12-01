// Nhà đày Buôn Ma Thuột line icon (Buôn Ma Thuột · Đắk Lắk), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NhaDayBuonMaThuotIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nhà đày Buôn Ma Thuột". */
  title?: string;
};

/** Nhà đày Buôn Ma Thuột, Buôn Ma Thuột · Đắk Lắk. Line icon on the 24 px grid. */
export function NhaDayBuonMaThuotIcon({ size = 24, color, strokeWidth = 1.75, title = "Nhà đày Buôn Ma Thuột", ...props }: NhaDayBuonMaThuotIconProps) {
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
      <path d="M2 9h20"/><path d="M2 10.4h20V20H2Z"/><path d="M9.4 20v-5.4c0-1.4 5.2-1.4 5.2 0V20"/><path d="M3 9l2.4-2.4h5.2L13 9M11 9l2.4-2.4h5.2L21 9"/>
    </svg>
  );
}

export default NhaDayBuonMaThuotIcon;
