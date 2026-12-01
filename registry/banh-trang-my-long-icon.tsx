// Bánh tráng Mỹ Lồng line icon (Mỹ Thạnh · Giồng Trôm · Vĩnh Long), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BanhTrangMyLongIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Bánh tráng Mỹ Lồng". */
  title?: string;
};

/** Bánh tráng Mỹ Lồng, Mỹ Thạnh · Giồng Trôm · Vĩnh Long. Line icon on the 24 px grid. */
export function BanhTrangMyLongIcon({ size = 24, color, strokeWidth = 1.75, title = "Bánh tráng Mỹ Lồng", ...props }: BanhTrangMyLongIconProps) {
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
      <path d="M6 3h16l-3 16H3Z"/><circle cx="10.4" cy="7.4" r="2.4"/><circle cx="16.8" cy="7.4" r="2.4"/><circle cx="8.6" cy="14.2" r="2.4"/><circle cx="15" cy="14.2" r="2.4"/><path d="M3 19l-1 3M19 19l-.8 3"/>
    </svg>
  );
}

export default BanhTrangMyLongIcon;
