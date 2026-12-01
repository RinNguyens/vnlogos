// Hoa giấy Thanh Tiên line icon (Phú Vang cũ · Huế), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HoaGiayThanhTienIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hoa giấy Thanh Tiên". */
  title?: string;
};

/** Hoa giấy Thanh Tiên, Phú Vang cũ · Huế. Line icon on the 24 px grid. */
export function HoaGiayThanhTienIcon({ size = 24, color, strokeWidth = 1.75, title = "Hoa giấy Thanh Tiên", ...props }: HoaGiayThanhTienIconProps) {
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
      <path d="M9 21h6l.6-6H8.4Z"/><path d="M12 15V9M8 15l-2-6M16 15l2-6"/><path d="M12 5a2.4 2.4 0 1 0 0 4.8a2.4 2.4 0 0 0 0-4.8Z"/><path d="M6 5.6a2 2 0 1 0 0 4a2 2 0 0 0 0-4Z"/><path d="M18 5.6a2 2 0 1 0 0 4a2 2 0 0 0 0-4Z"/>
    </svg>
  );
}

export default HoaGiayThanhTienIcon;
