// Trường Lũy Quảng Ngãi line icon (Nghĩa Hành, Ba Tơ cũ · Quảng Ngãi), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type TruongLuyQuangNgaiIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Trường Lũy Quảng Ngãi". */
  title?: string;
};

/** Trường Lũy Quảng Ngãi, Nghĩa Hành, Ba Tơ cũ · Quảng Ngãi. Line icon on the 24 px grid. */
export function TruongLuyQuangNgaiIcon({ size = 24, color, strokeWidth = 1.75, title = "Trường Lũy Quảng Ngãi", ...props }: TruongLuyQuangNgaiIconProps) {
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
      <path d="M3 20h8l2-4h8"/><path d="M3 16h7l2-4h9"/><path d="M3 16v4M21 12v4M10 16v4M16 12v4"/><path d="M6 16v4M18 12v4"/>
    </svg>
  );
}

export default TruongLuyQuangNgaiIcon;
