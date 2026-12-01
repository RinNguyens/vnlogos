// Đặc khu Cồn Cỏ line icon (Huyện đảo Cồn Cỏ cũ · Quảng Trị), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DacKhuConCoIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đặc khu Cồn Cỏ". */
  title?: string;
};

/** Đặc khu Cồn Cỏ, Huyện đảo Cồn Cỏ cũ · Quảng Trị. Line icon on the 24 px grid. */
export function DacKhuConCoIcon({ size = 24, color, strokeWidth = 1.75, title = "Đặc khu Cồn Cỏ", ...props }: DacKhuConCoIconProps) {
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
      <path d="M2 14h20"/><path d="M4 14c1-3 4-5 8-5s7 1.4 8 5"/><path d="M6 11c1-3 3-4.4 6-4.4s5 1.4 6 4.4"/><path d="M3 18c2-1 3 1 5 0s3 1 5 0 3 1 5 0"/>
    </svg>
  );
}

export default DacKhuConCoIcon;
