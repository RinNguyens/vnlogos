// Quảng Bình Quan line icon (Đồng Hới · Quảng Trị), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type QuangBinhQuanIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Quảng Bình Quan". */
  title?: string;
};

/** Quảng Bình Quan, Đồng Hới · Quảng Trị. Line icon on the 24 px grid. */
export function QuangBinhQuanIcon({ size = 24, color, strokeWidth = 1.75, title = "Quảng Bình Quan", ...props }: QuangBinhQuanIconProps) {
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
      <path d="M2 21h20"/><path d="M4 21v-6h16v6"/><path d="M4 15v-1.6h2V15M18 15v-1.6h2V15"/><path d="M8 21V11h8v10"/><path d="M10.4 21v-3a1.6 1.6 0 0 1 3.2 0v3"/><path d="M6.4 11c1.4 0 2.2-.8 2.6-2h6c.4 1.2 1.2 2 2.6 2Z"/><path d="M8.6 7.4c1 0 1.6-.6 2-1.4h2.8c.4.8 1 1.4 2 1.4Z"/>
    </svg>
  );
}

export default QuangBinhQuanIcon;
