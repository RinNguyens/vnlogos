// Thịt kho trứng line icon (Mâm cỗ Tết · Tết Đinh Mùi 2027), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThitKhoTrungIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Thịt kho trứng". */
  title?: string;
};

/** Thịt kho trứng, Mâm cỗ Tết · Tết Đinh Mùi 2027. Line icon on the 24 px grid. */
export function ThitKhoTrungIcon({ size = 24, color, strokeWidth = 1.75, title = "Thịt kho trứng", ...props }: ThitKhoTrungIconProps) {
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
      <path d="M2.5 13h19"/>
      <path d="M3.2 13 5 17.6c.6 1.6 2 2.4 3.6 2.4h6.8c1.6 0 3-.8 3.6-2.4l1.8-4.6"/>
      <path d="M2.8 12.8c-.3-3 1.4-6 3.8-6s4.1 3 3.8 6"/>
      <circle cx="6.6" cy="10.4" r="1.6"/>
      <path d="M12.2 12.8V9.6c0-1 .7-1.7 1.7-1.7h5.6c1 0 1.7.7 1.7 1.7v3.2"/>
      <path d="M12.2 10.6h9"/>
      <path d="M12.8 7.9c-.2-2.4 1.2-4.6 3.2-4.6s3.4 2.2 3.2 4.6"/>
    </svg>
  );
}

export default ThitKhoTrungIcon;
