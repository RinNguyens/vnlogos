// Vùng mỏ line icon (Cẩm Phả, Hòn Gai, Vàng Danh · Quảng Ninh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThoMoCamPhaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Vùng mỏ". */
  title?: string;
};

/** Vùng mỏ, Cẩm Phả, Hòn Gai, Vàng Danh · Quảng Ninh. Line icon on the 24 px grid. */
export function ThoMoCamPhaIcon({ size = 24, color, strokeWidth = 1.75, title = "Vùng mỏ", ...props }: ThoMoCamPhaIconProps) {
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
      <path d="M3 12.6h18l-1.6 6H4.6Z"/><path d="M3.6 12.6 6 10l2 1.2 2.4-2.4 2.4 1.6 2.6-2 2.2 1.6 2.4-.6 1 3.2"/><circle cx="7.4" cy="20.2" r="1.4"/><circle cx="16.6" cy="20.2" r="1.4"/><path d="M8.4 8C8.4 4.6 10.2 2.8 12.6 2.8S16.8 4.6 16.8 8H7.6"/><circle cx="15" cy="6" r=".9"/>
    </svg>
  );
}

export default ThoMoCamPhaIcon;
