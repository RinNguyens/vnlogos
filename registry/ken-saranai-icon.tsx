// Kèn Saranai line icon (Người Chăm · Nhạc cụ Việt), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type KenSaranaiIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Kèn Saranai". */
  title?: string;
};

/** Kèn Saranai, Người Chăm · Nhạc cụ Việt. Line icon on the 24 px grid. */
export function KenSaranaiIcon({ size = 24, color, strokeWidth = 1.75, title = "Kèn Saranai", ...props }: KenSaranaiIconProps) {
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
      <path d="M3.7 4.6L5.2 3.3L6 5.1L5.4 5.7ZM5.7 5.4L6.7 6.4"/><path d="M5.6 7.7L8 5.5L14.9 11.1M5.6 7.7L10.5 15.1"/><path d="M10.3 15.6L15.4 11"/><path d="M11.2 15.6C12.4 17.4 13.4 19.2 14.5 21.2M15.3 11.9C17 13.3 18.7 14.5 20.6 15.7"/><path d="M14.5 21.2A4.1 1.1 -42 1 0 20.6 15.7A4.1 1.1 -42 1 0 14.5 21.2Z"/><circle cx="9.8" cy="9.9" r=".4"/><circle cx="11.6" cy="11.9" r=".4"/>
    </svg>
  );
}

export default KenSaranaiIcon;
