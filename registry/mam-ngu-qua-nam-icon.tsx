// Mâm ngũ quả miền Nam line icon (Bàn thờ gia tiên · Tết Đinh Mùi 2027), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type MamNguQuaNamIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Mâm ngũ quả miền Nam". */
  title?: string;
};

/** Mâm ngũ quả miền Nam, Bàn thờ gia tiên · Tết Đinh Mùi 2027. Line icon on the 24 px grid. */
export function MamNguQuaNamIcon({ size = 24, color, strokeWidth = 1.75, title = "Mâm ngũ quả miền Nam", ...props }: MamNguQuaNamIconProps) {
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
      <path d="M2.5 17.5c.6 1.6 4.4 2.5 9.5 2.5s8.9-.9 9.5-2.5Z"/><path d="M7.1 16.4L4.9 16.2L5.2 14.7L3.2 13.6L3.9 12.2L2.4 10.5L3.6 9.4L2.9 7.4L4.3 6.9L4.6 4.8L6 5.2L7.2 3.5L8.2 4.6L10.1 3.8L10.4 5.2L12.5 5.5L12.1 6.9L13.8 8.3L12.8 9.4L14 11.4L12.6 12.2L13.3 14.3L11.8 14.7L12 16.7L10.6 16.4"/><path d="M8.4 4.2c0-.9.4-1.5 1-1.9"/><path d="M14 17.5c-1.4-1-2-2.6-1.8-4.4.4-2.6 2.4-4.4 4.8-4.4s4.4 1.8 4.6 4.4c.2 1.8-.6 3.4-2 4.4"/><path d="M14.6 9.4l2.4 1.2 2.4-1.2"/>
    </svg>
  );
}

export default MamNguQuaNamIcon;
