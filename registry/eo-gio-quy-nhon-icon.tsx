// Eo Gió line icon (Nhơn Lý · Quy Nhơn · Gia Lai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type EoGioQuyNhonIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Eo Gió". */
  title?: string;
};

/** Eo Gió, Nhơn Lý · Quy Nhơn · Gia Lai. Line icon on the 24 px grid. */
export function EoGioQuyNhonIcon({ size = 24, color, strokeWidth = 1.75, title = "Eo Gió", ...props }: EoGioQuyNhonIconProps) {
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
      <path d="M2 6h20"/><path d="M2 9h4.4c1.6 2 2 4.6 2.4 7 .4 2.4 1.2 4 1.6 6H2Z"/><path d="M22 8h-4.6c-1.6 2.2-2 4.8-2.4 7.4-.4 2.4-1 4.4-1.4 6.6H22Z"/><path d="M10.4 12h3.2"/>
    </svg>
  );
}

export default EoGioQuyNhonIcon;
