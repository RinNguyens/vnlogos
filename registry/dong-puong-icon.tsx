// Động Puông line icon (Sông Năng · Ba Bể · Thái Nguyên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DongPuongIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Động Puông". */
  title?: string;
};

/** Động Puông, Sông Năng · Ba Bể · Thái Nguyên. Line icon on the 24 px grid. */
export function DongPuongIcon({ size = 24, color, strokeWidth = 1.75, title = "Động Puông", ...props }: DongPuongIconProps) {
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
      <path d="M2 21V9l4-4.6 3 2 4-3.6 4 3.4 3-1.2 2 3V21"/><path d="M5.4 21c.4-5 2.8-8.6 6.6-8.6s6.2 3.6 6.6 8.6"/><path d="M7 19.4c3-1 7-1 10 0"/><path d="M10.6 18.4h2.8"/>
    </svg>
  );
}

export default DongPuongIcon;
