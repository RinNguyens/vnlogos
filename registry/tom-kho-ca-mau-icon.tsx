// Tôm khô Cà Mau line icon (Rạch Gốc · Ngọc Hiển · Cà Mau), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type TomKhoCaMauIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Tôm khô Cà Mau". */
  title?: string;
};

/** Tôm khô Cà Mau, Rạch Gốc · Ngọc Hiển · Cà Mau. Line icon on the 24 px grid. */
export function TomKhoCaMauIcon({ size = 24, color, strokeWidth = 1.75, title = "Tôm khô Cà Mau", ...props }: TomKhoCaMauIconProps) {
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
      <ellipse cx="12" cy="15" rx="10" ry="4.4"/><path d="M6.6 14.4c.8-1.4 2.6-1.4 3 0M11.4 13.4c.8-1.4 2.6-1.4 3 0M14 16.4c.8-1.4 2.6-1.4 3 0M8.4 17c.8-1.4 2.6-1.4 3 0"/><circle cx="18" cy="5" r="2.4"/>
    </svg>
  );
}

export default TomKhoCaMauIcon;
