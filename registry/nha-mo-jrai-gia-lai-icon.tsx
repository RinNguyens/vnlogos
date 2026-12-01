// Nhà mồ Jrai line icon (Pleiku · Chư Păh · Gia Lai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NhaMoJraiGiaLaiIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nhà mồ Jrai". */
  title?: string;
};

/** Nhà mồ Jrai, Pleiku · Chư Păh · Gia Lai. Line icon on the 24 px grid. */
export function NhaMoJraiGiaLaiIcon({ size = 24, color, strokeWidth = 1.75, title = "Nhà mồ Jrai", ...props }: NhaMoJraiGiaLaiIconProps) {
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
      <path d="M12 4L18 15H6Z"/><path d="M12 4c-.6-1.4-1.6-2-2.6-1.8M12 4c.6-1.4 1.6-2 2.6-1.8"/><path d="M9 11.4h6"/><path d="M8.4 15v4.6h7.2V15"/><path d="M2 21h20"/><circle cx="3.6" cy="14" r="1.4"/><path d="M2.4 21v-4.4h2.4V21"/><circle cx="20.4" cy="14" r="1.4"/><path d="M19.2 21v-4.4h2.4V21"/>
    </svg>
  );
}

export default NhaMoJraiGiaLaiIcon;
