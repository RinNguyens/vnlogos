// Bánh tráng phơi sương Trảng Bàng line icon (Trảng Bàng · Tây Ninh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BanhTrangTrangBangIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Bánh tráng phơi sương Trảng Bàng". */
  title?: string;
};

/** Bánh tráng phơi sương Trảng Bàng, Trảng Bàng · Tây Ninh. Line icon on the 24 px grid. */
export function BanhTrangTrangBangIcon({ size = 24, color, strokeWidth = 1.75, title = "Bánh tráng phơi sương Trảng Bàng", ...props }: BanhTrangTrangBangIconProps) {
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
      <rect x="3" y="7" width="18" height="14" rx="1.5"/><circle cx="8" cy="11.5" r="2.4"/><circle cx="15.5" cy="11.5" r="2.4"/><circle cx="8" cy="17" r="2.4"/><circle cx="15.5" cy="17" r="2.4"/><path d="M5 3.5a2 2 0 1 0 2.5 2.5 1.6 1.6 0 1 1-2.5-2.5Z"/>
    </svg>
  );
}

export default BanhTrangTrangBangIcon;
