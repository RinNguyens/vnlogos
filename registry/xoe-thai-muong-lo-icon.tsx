// Xòe Thái Mường Lò line icon (Nghĩa Lộ · Lào Cai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type XoeThaiMuongLoIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Xòe Thái Mường Lò". */
  title?: string;
};

/** Xòe Thái Mường Lò, Nghĩa Lộ · Lào Cai. Line icon on the 24 px grid. */
export function XoeThaiMuongLoIcon({ size = 24, color, strokeWidth = 1.75, title = "Xòe Thái Mường Lò", ...props }: XoeThaiMuongLoIconProps) {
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
      <path d="M12 14.6c-1.6-1.6-.6-3.4 0-5 .6 1.6 1.6 3.4 0 5Z"/><circle cx="4.4" cy="10" r="1.3"/><path d="M4.4 11.8 3.6 17h1.6"/><circle cx="19.6" cy="10" r="1.3"/><path d="M19.6 11.8l.8 5.2h-1.6"/><circle cx="8.6" cy="14.6" r="1.3"/><path d="M8.6 16.4 7.6 21h2"/><circle cx="15.4" cy="14.6" r="1.3"/><path d="M15.4 16.4l1 4.6h-2"/><path d="M5.6 13.4 7.4 15M18.4 13.4 16.6 15"/>
    </svg>
  );
}

export default XoeThaiMuongLoIcon;
