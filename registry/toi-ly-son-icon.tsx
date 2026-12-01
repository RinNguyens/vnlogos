// Tỏi Lý Sơn line icon (Đặc khu Lý Sơn · Quảng Ngãi), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ToiLySonIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Tỏi Lý Sơn". */
  title?: string;
};

/** Tỏi Lý Sơn, Đặc khu Lý Sơn · Quảng Ngãi. Line icon on the 24 px grid. */
export function ToiLySonIcon({ size = 24, color, strokeWidth = 1.75, title = "Tỏi Lý Sơn", ...props }: ToiLySonIconProps) {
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
      <path d="M12 3v6M12 3L8 9M12 3l4 6"/><path d="M12 9c1 2 4 3.4 4 6.4S14 20 12 20s-4-1.6-4-4.6S11 11 12 9Z"/><path d="M6.4 11c.6 1.4 2 2.4 2 4.4M17.6 11c-.6 1.4-2 2.4-2 4.4"/><path d="M3 21h18"/>
    </svg>
  );
}

export default ToiLySonIcon;
