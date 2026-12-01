// Cột mốc A Pa Chải line icon (Sín Thầu · Mường Nhé cũ · Điện Biên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CotMocAPaChaiIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cột mốc A Pa Chải". */
  title?: string;
};

/** Cột mốc A Pa Chải, Sín Thầu · Mường Nhé cũ · Điện Biên. Line icon on the 24 px grid. */
export function CotMocAPaChaiIcon({ size = 24, color, strokeWidth = 1.75, title = "Cột mốc A Pa Chải", ...props }: CotMocAPaChaiIconProps) {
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
      <path d="M9.6 17.6 12 2.6l2.4 15"/><path d="M12 2.6l1 15"/><path d="M8.6 17.6h6.8l.6 2h-8Z"/><path d="M2 15.4 6 11l2.4 1.6M22 15.4 18 11l-2.4 1.6"/><path d="M2 21.4h20"/>
    </svg>
  );
}

export default CotMocAPaChaiIcon;
