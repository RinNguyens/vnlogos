// Văn miếu Trấn Biên line icon (Biên Hoà cũ (phường Trấn Biên) · Đồng Nai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type VanMieuTranBienIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Văn miếu Trấn Biên". */
  title?: string;
};

/** Văn miếu Trấn Biên, Biên Hoà cũ (phường Trấn Biên) · Đồng Nai. Line icon on the 24 px grid. */
export function VanMieuTranBienIcon({ size = 24, color, strokeWidth = 1.75, title = "Văn miếu Trấn Biên", ...props }: VanMieuTranBienIconProps) {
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
      <path d="M3 17v-5h18v5"/><path d="M8 17v-7h8v7"/><path d="M2.5 12l1.5-1.5h3.5M21.5 12 20 10.5h-3.5"/><path d="M7 10l2-2h6l2 2"/><path d="M9 8l1.5-2h3L15 8"/><path d="M10.5 17v-2.5a1.5 1.5 0 0 1 3 0V17"/><path d="M5 20.5h14"/>
    </svg>
  );
}

export default VanMieuTranBienIcon;
