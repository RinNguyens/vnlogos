// Hòn Chông line icon (Bình An · Kiên Lương · An Giang), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HonChongKienLuongIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hòn Chông". */
  title?: string;
};

/** Hòn Chông, Bình An · Kiên Lương · An Giang. Line icon on the 24 px grid. */
export function HonChongKienLuongIcon({ size = 24, color, strokeWidth = 1.75, title = "Hòn Chông", ...props }: HonChongKienLuongIconProps) {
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
      <path d="M2 3c2 .4 3 2 3.2 4.4.2 3-.4 6 .4 8.6"/><path d="M13 16l.4-3-.6-2.4 1-3 .4-2 1.4-.8 1.2 1 .2 2.4 1 2.4-.4 2.8.6 2.6"/><path d="M2 16h20"/><path d="M3 20c5 1.2 12 1.2 18-1"/>
    </svg>
  );
}

export default HonChongKienLuongIcon;
