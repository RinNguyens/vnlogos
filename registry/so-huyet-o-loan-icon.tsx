// Sò huyết đầm Ô Loan line icon (Tuy An · Đắk Lắk), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type SoHuyetOLoanIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Sò huyết đầm Ô Loan". */
  title?: string;
};

/** Sò huyết đầm Ô Loan, Tuy An · Đắk Lắk. Line icon on the 24 px grid. */
export function SoHuyetOLoanIcon({ size = 24, color, strokeWidth = 1.75, title = "Sò huyết đầm Ô Loan", ...props }: SoHuyetOLoanIconProps) {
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
      <path d="M3 16C2.6 9 6.6 4 12 4s9.4 5 9 12c-2.6 3-15.4 3-18 0Z"/><path d="M12 19V5M7.4 18.4L5 8.6M16.6 18.4L19 8.6"/>
    </svg>
  );
}

export default SoHuyetOLoanIcon;
