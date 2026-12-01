// Động Tam Thanh line icon (Phường Tam Thanh · Lạng Sơn), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DongTamThanhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Động Tam Thanh". */
  title?: string;
};

/** Động Tam Thanh, Phường Tam Thanh · Lạng Sơn. Line icon on the 24 px grid. */
export function DongTamThanhIcon({ size = 24, color, strokeWidth = 1.75, title = "Động Tam Thanh", ...props }: DongTamThanhIconProps) {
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
      <path d="M2 21V7c4-3 14-4 20-1v15"/><path d="M14.2 10.4V9c0-1.6 1-2.6 2.4-2.6S19 7.4 19 9v1.4Z"/><path d="M7.4 17.4h2v-1.6h2v-1.6h2v-1.6h2"/><path d="M4.4 21v-3.2h5.2V21"/><path d="M3.4 18h7.2"/>
    </svg>
  );
}

export default DongTamThanhIcon;
