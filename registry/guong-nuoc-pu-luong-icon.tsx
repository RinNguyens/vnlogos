// Guồng nước Pù Luông line icon (Pù Luông, Bá Thước · Thanh Hoá), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type GuongNuocPuLuongIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Guồng nước Pù Luông". */
  title?: string;
};

/** Guồng nước Pù Luông, Pù Luông, Bá Thước · Thanh Hoá. Line icon on the 24 px grid. */
export function GuongNuocPuLuongIcon({ size = 24, color, strokeWidth = 1.75, title = "Guồng nước Pù Luông", ...props }: GuongNuocPuLuongIconProps) {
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
      <circle cx="10" cy="10" r="7"/><path d="M10 3v14M3 10h14M5 5l10 10M15 5 5 15"/><path d="M7 20.4 10 10l3 10.4"/><path d="M15.6 6.2l6.4 2.4"/><path d="M2 20.6c1.4-.6 2.8-.6 4.2 0M15 20.6c1.4-.6 2.8-.6 4.2 0"/>
    </svg>
  );
}

export default GuongNuocPuLuongIcon;
