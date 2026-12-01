// Toà Thánh Tây Ninh line icon (Hoà Thành · Tây Ninh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ToaThanhTayNinhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Toà Thánh Tây Ninh". */
  title?: string;
};

/** Toà Thánh Tây Ninh, Hoà Thành · Tây Ninh. Line icon on the 24 px grid. */
export function ToaThanhTayNinhIcon({ size = 24, color, strokeWidth = 1.75, title = "Toà Thánh Tây Ninh", ...props }: ToaThanhTayNinhIconProps) {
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
      <path d="M3.5 20V9h4v11M16.5 20V9h4v11"/><path d="M3.5 13h4M3.5 16.5h4M16.5 13h4M16.5 16.5h4"/><path d="M4.5 9c0-2 1-3.5 1.5-4.5C6.5 5.5 7.5 7 7.5 9M16.5 9c0-2 1-3.5 1.5-4.5.5 1 1.5 2.5 1.5 4.5"/><path d="M7.5 20v-7h9v7"/><path d="M6.5 13c2 0 3-1.5 3.5-2.5h4c.5 1 1.5 2.5 3.5 2.5"/><circle cx="12" cy="15.5" r="1.2"/><path d="M2.5 20h19"/>
    </svg>
  );
}

export default ToaThanhTayNinhIcon;
