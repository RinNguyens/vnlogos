// Bánh pía Sóc Trăng line icon (Vũng Thơm · Châu Thành · Cần Thơ), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BanhPiaSocTrangIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Bánh pía Sóc Trăng". */
  title?: string;
};

/** Bánh pía Sóc Trăng, Vũng Thơm · Châu Thành · Cần Thơ. Line icon on the 24 px grid. */
export function BanhPiaSocTrangIcon({ size = 24, color, strokeWidth = 1.75, title = "Bánh pía Sóc Trăng", ...props }: BanhPiaSocTrangIconProps) {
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
      <ellipse cx="9" cy="7.4" rx="7" ry="2.6"/><path d="M2 7.4v3c0 1.4 3 2.6 7 2.6s7-1.2 7-2.6v-3"/><path d="M11 20.4 13.6 15l8.4 2v2.4Z"/><path d="M11 20.4l11-1"/><circle cx="17.6" cy="18.6" r=".8"/>
    </svg>
  );
}

export default BanhPiaSocTrangIcon;
