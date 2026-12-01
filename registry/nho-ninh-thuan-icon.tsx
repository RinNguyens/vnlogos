// Nho Ninh Thuận line icon (Phan Rang · Khánh Hoà), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NhoNinhThuanIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nho Ninh Thuận". */
  title?: string;
};

/** Nho Ninh Thuận, Phan Rang · Khánh Hoà. Line icon on the 24 px grid. */
export function NhoNinhThuanIcon({ size = 24, color, strokeWidth = 1.75, title = "Nho Ninh Thuận", ...props }: NhoNinhThuanIconProps) {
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
      <path d="M2 4h20"/><path d="M12 4v3"/><circle cx="10" cy="9.4" r="1.8"/><circle cx="14" cy="9.4" r="1.8"/><circle cx="8" cy="13" r="1.8"/><circle cx="12" cy="13" r="1.8"/><circle cx="16" cy="13" r="1.8"/><circle cx="10" cy="16.6" r="1.8"/><circle cx="14" cy="16.6" r="1.8"/><circle cx="12" cy="20.2" r="1.8"/><path d="M15 6.4c1.6-.4 2.4.6 1.8 1.4"/>
    </svg>
  );
}

export default NhoNinhThuanIcon;
