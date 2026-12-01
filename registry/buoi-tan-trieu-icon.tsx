// Bưởi Tân Triều line icon (Tân Triều, Vĩnh Cửu cũ · Đồng Nai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BuoiTanTrieuIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Bưởi Tân Triều". */
  title?: string;
};

/** Bưởi Tân Triều, Tân Triều, Vĩnh Cửu cũ · Đồng Nai. Line icon on the 24 px grid. */
export function BuoiTanTrieuIcon({ size = 24, color, strokeWidth = 1.75, title = "Bưởi Tân Triều", ...props }: BuoiTanTrieuIconProps) {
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
      <path d="M12 6c4 0 6 4 6 8s-2.5 6.5-6 6.5S6 18 6 14s2-8 6-8Z"/><path d="M12 6V3.5"/><path d="M13 4.5c1.5-1.5 4-1.5 5.5 0-1.5 1.5-4 1.5-5.5 0Z"/>
    </svg>
  );
}

export default BuoiTanTrieuIcon;
