// Đàn ta lư line icon (Đakrông, Hướng Hoá cũ · Quảng Trị), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DanTaLuIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đàn ta lư". */
  title?: string;
};

/** Đàn ta lư, Đakrông, Hướng Hoá cũ · Quảng Trị. Line icon on the 24 px grid. */
export function DanTaLuIcon({ size = 24, color, strokeWidth = 1.75, title = "Đàn ta lư", ...props }: DanTaLuIconProps) {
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
      <path d="M3.4 20.6L19.4 4.6"/><path d="M5.4 21.6L20.4 6.6M2.4 18.6L17.4 3.6"/><path d="M17.4 3.6l-1.6-1.6M20.4 6.6l1.6-1.6"/><path d="M8.4 14.6c2 2 4 3 7 4"/>
    </svg>
  );
}

export default DanTaLuIcon;
