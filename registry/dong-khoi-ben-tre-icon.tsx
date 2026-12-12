// Đồng Khởi Bến Tre line icon (Định Thuỷ · Mỏ Cày · Vĩnh Long), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DongKhoiBenTreIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đồng Khởi Bến Tre". */
  title?: string;
};

/** Đồng Khởi Bến Tre, Định Thuỷ · Mỏ Cày · Vĩnh Long. Line icon on the 24 px grid. */
export function DongKhoiBenTreIcon({ size = 24, color, strokeWidth = 1.75, title = "Đồng Khởi Bến Tre", ...props }: DongKhoiBenTreIconProps) {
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
      <path d="M11 21l-.4-6h2.8l-.4 6"/><path d="M12 15c-2.6-1.4-2-4 0-6.6 1.2 2 3 3.4 1.6 5.4"/><path d="M3 21c.4-6 1-10 2.4-13"/><path d="M5.4 8c-1.4-.6-2.8 0-3.4 1M5.4 8c1.4-1 3-1 4 0M5.4 8c0-1.4.8-2.6 2-3"/><path d="M20 21c-.2-5-.6-8-1.6-10.4"/><path d="M18.4 10.6c1.4-.8 2.8-.4 3.6.4M18.4 10.6c-1.4-.6-2.8-.2-3.4.6"/><path d="M2 21h20"/>
    </svg>
  );
}

export default DongKhoiBenTreIcon;
