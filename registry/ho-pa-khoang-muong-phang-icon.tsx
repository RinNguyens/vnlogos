// Hồ Pá Khoang line icon (xã Mường Phăng · Điện Biên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HoPaKhoangMuongPhangIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hồ Pá Khoang". */
  title?: string;
};

/** Hồ Pá Khoang, xã Mường Phăng · Điện Biên. Line icon on the 24 px grid. */
export function HoPaKhoangMuongPhangIcon({ size = 24, color, strokeWidth = 1.75, title = "Hồ Pá Khoang", ...props }: HoPaKhoangMuongPhangIconProps) {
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
      <path d="M3 17.4c0-1.8 1.4-2.8 2.8-2.2.2-2-.6-4.4.6-5.2 1.4-.6 2 1.6 2.4 3.2.6-2 1.2-5 3-5 1.4.2.6 3.2.4 4.8 1.4-1 3-2 4.4-1.2 1.2 1-1 2.4-2 3.4 1.6 0 4 .6 3.8 2.2-.6 1.6-4.6 1-6.6.8-2.4.6-6 1-7.8-.2-.6-.4-1-.8-1-1.6Z"/><circle cx="11.4" cy="16.4" r="1.2"/>
    </svg>
  );
}

export default HoPaKhoangMuongPhangIcon;
