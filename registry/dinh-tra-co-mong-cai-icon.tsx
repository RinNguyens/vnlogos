// Đình Trà Cổ line icon (Trà Cổ, Móng Cái · Quảng Ninh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DinhTraCoMongCaiIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đình Trà Cổ". */
  title?: string;
};

/** Đình Trà Cổ, Trà Cổ, Móng Cái · Quảng Ninh. Line icon on the 24 px grid. */
export function DinhTraCoMongCaiIcon({ size = 24, color, strokeWidth = 1.75, title = "Đình Trà Cổ", ...props }: DinhTraCoMongCaiIconProps) {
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
      <path d="M2 11.6c.8 1.6 2.2 2.6 4.4 2.8h11.2c2.2-.2 3.6-1.2 4.4-2.8"/><path d="M2 11.6c-.4-1.4 0-2.6.8-3.2M22 11.6c.4-1.4 0-2.6-.8-3.2"/><path d="M6.4 14.4c1.6-2 3-4.6 4-6.4h3.2c1 1.8 2.4 4.4 4 6.4"/><path d="M6 14.4V19M10 14.4V19M14 14.4V19M18 14.4V19"/><path d="M3 19h18"/><path d="M2 21.6h20"/>
    </svg>
  );
}

export default DinhTraCoMongCaiIcon;
