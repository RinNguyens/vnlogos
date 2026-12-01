// Đình Bình Thuỷ line icon (Bình Thuỷ · Cần Thơ), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DinhBinhThuyIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đình Bình Thuỷ". */
  title?: string;
};

/** Đình Bình Thuỷ, Bình Thuỷ · Cần Thơ. Line icon on the 24 px grid. */
export function DinhBinhThuyIcon({ size = 24, color, strokeWidth = 1.75, title = "Đình Bình Thuỷ", ...props }: DinhBinhThuyIconProps) {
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
      <circle cx="12" cy="3" r="1"/><path d="M8.4 6.4h7.2l1.4 1.6H7Z"/><path d="M6 10.6h12l1.6 1.8H4.4Z"/><path d="M3.6 15.2h16.8l1.6 1.8H2Z"/><path d="M5 17v4h14v-4"/><path d="M8.6 8v2.6M15.4 8v2.6M6.6 12.4v2.8M17.4 12.4v2.8"/>
    </svg>
  );
}

export default DinhBinhThuyIcon;
