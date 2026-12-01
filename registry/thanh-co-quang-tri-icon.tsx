// Thành cổ Quảng Trị line icon (Thị xã Quảng Trị cũ · Quảng Trị), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThanhCoQuangTriIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Thành cổ Quảng Trị". */
  title?: string;
};

/** Thành cổ Quảng Trị, Thị xã Quảng Trị cũ · Quảng Trị. Line icon on the 24 px grid. */
export function ThanhCoQuangTriIcon({ size = 24, color, strokeWidth = 1.75, title = "Thành cổ Quảng Trị", ...props }: ThanhCoQuangTriIconProps) {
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
      <path d="M4 4h6M14 4h6v6M20 14v6h-6M10 20H4v-6M4 10V4"/><path d="M10 10.6l2-1.4 2 1.4v2.8l-2 1.4-2-1.4Z"/><path d="M7 17l1-1M17 7l-1 1"/>
    </svg>
  );
}

export default ThanhCoQuangTriIcon;
