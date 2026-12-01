// Bánh tét line icon (Miền Tây · Tết Đinh Mùi 2027), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BanhTetMienNamIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Bánh tét". */
  title?: string;
};

/** Bánh tét, Miền Tây · Tết Đinh Mùi 2027. Line icon on the 24 px grid. */
export function BanhTetMienNamIcon({ size = 24, color, strokeWidth = 1.75, title = "Bánh tét", ...props }: BanhTetMienNamIconProps) {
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
      <path d="M13.5 12.5H5c-1.7 0-2.5-1.8-2.5-4S3.3 4.5 5 4.5h11.5c1.5 0 2.3 1.5 2.4 3.4"/>
      <path d="M7 4.5c.9 2.6.9 5.4 0 8M11 4.5c.9 2.6.9 5.4 0 8M15 4.5c.5 1.1.8 2.3.9 3.5"/>
      <path d="M10.4 16.2c0-3.6 2.4-6.4 5.6-6.4s5.5 2.8 5.5 6.4-2.4 4.3-5.5 4.3-5.6-.7-5.6-4.3Z"/>
      <path d="M15.2 13c1.8-.5 3.1.7 2.8 2.3-.3 1.4-1.8 2.2-3 1.6-1.3-.7-1.3-3.5.2-3.9Z"/>
    </svg>
  );
}

export default BanhTetMienNamIcon;
