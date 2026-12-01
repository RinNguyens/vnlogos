// Nhã nhạc cung đình line icon (Đại Nội Huế · Huế), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NhaNhacHueIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nhã nhạc cung đình". */
  title?: string;
};

/** Nhã nhạc cung đình, Đại Nội Huế · Huế. Line icon on the 24 px grid. */
export function NhaNhacHueIcon({ size = 24, color, strokeWidth = 1.75, title = "Nhã nhạc cung đình", ...props }: NhaNhacHueIconProps) {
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
      <path d="M5 9c0-2.6 14-2.6 14 0v5c0 2.6-14 2.6-14 0Z"/><path d="M5 9c0 2.6 14 2.6 14 0"/><path d="M7 16l-2 5M17 16l2 5M9.4 17.6l-.6 3.4M14.6 17.6l.6 3.4"/><path d="M8 3l7 5M16 3L9 8"/>
    </svg>
  );
}

export default NhaNhacHueIcon;
