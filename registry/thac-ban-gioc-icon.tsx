// Thác Bản Giốc line icon (Đàm Thuỷ · Trùng Khánh cũ · Cao Bằng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThacBanGiocIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Thác Bản Giốc". */
  title?: string;
};

/** Thác Bản Giốc, Đàm Thuỷ · Trùng Khánh cũ · Cao Bằng. Line icon on the 24 px grid. */
export function ThacBanGiocIcon({ size = 24, color, strokeWidth = 1.75, title = "Thác Bản Giốc", ...props }: ThacBanGiocIconProps) {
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
      <path d="M2 4.6h5.4l1.2 4.4h5l1.2-3.6H22"/><path d="M3.6 6c-.4 3 .4 6 0 9.6M6.4 6c.4 3-.4 6.2 0 9.8M10.4 10.4c-.3 2 .3 3.6 0 5.6M12.6 10.4c.3 2-.3 3.8 0 5.8M17 7c-.4 3 .4 5.6 0 8.8M20 7c.4 3-.4 5.8 0 9"/><path d="M2 18.4c3.4 1.4 6.6 1.4 10 0s6.6-1.4 10 0"/><path d="M5 21.4h4M14.4 21.4h5"/>
    </svg>
  );
}

export default ThacBanGiocIcon;
