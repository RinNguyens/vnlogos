// Đèo Khau Cốc Chà line icon (QL4A · Bảo Lạc · Cao Bằng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DeoKhauCocChaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đèo Khau Cốc Chà". */
  title?: string;
};

/** Đèo Khau Cốc Chà, QL4A · Bảo Lạc · Cao Bằng. Line icon on the 24 px grid. */
export function DeoKhauCocChaIcon({ size = 24, color, strokeWidth = 1.75, title = "Đèo Khau Cốc Chà", ...props }: DeoKhauCocChaIconProps) {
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
      <path d="M5.4 3.4h12.2a2.2 2.2 0 0 1 0 4.4H6.4a2.2 2.2 0 0 0 0 4.4h11.2a2.2 2.2 0 0 1 0 4.4H6.4a2.2 2.2 0 0 0 0 4.4h12.2"/>
    </svg>
  );
}

export default DeoKhauCocChaIcon;
