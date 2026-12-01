// Cà phê Buôn Ma Thuột line icon (Buôn Ma Thuột · Đắk Lắk), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CaPheBuonMaThuotIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cà phê Buôn Ma Thuột". */
  title?: string;
};

/** Cà phê Buôn Ma Thuột, Buôn Ma Thuột · Đắk Lắk. Line icon on the 24 px grid. */
export function CaPheBuonMaThuotIcon({ size = 24, color, strokeWidth = 1.75, title = "Cà phê Buôn Ma Thuột", ...props }: CaPheBuonMaThuotIconProps) {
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
      <path d="M2 4c5 0 10 3 13 8"/><path d="M6 4.6C6.6 2.8 8.4 2 10 2.4 9.6 4 8 5 6 4.6Z"/><circle cx="13" cy="13.6" r="2.2"/><circle cx="17.4" cy="13.6" r="2.2"/><circle cx="15.2" cy="17.6" r="2.2"/><path d="M4 21h16"/>
    </svg>
  );
}

export default CaPheBuonMaThuotIcon;
