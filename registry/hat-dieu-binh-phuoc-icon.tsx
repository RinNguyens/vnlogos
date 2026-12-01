// Hạt điều Bình Phước line icon (Bình Phước cũ · Đồng Nai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HatDieuBinhPhuocIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hạt điều Bình Phước". */
  title?: string;
};

/** Hạt điều Bình Phước, Bình Phước cũ · Đồng Nai. Line icon on the 24 px grid. */
export function HatDieuBinhPhuocIcon({ size = 24, color, strokeWidth = 1.75, title = "Hạt điều Bình Phước", ...props }: HatDieuBinhPhuocIconProps) {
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
      <path d="M10 3.5c3 0 5 2.5 5.3 6s-1 6.5-4.3 6.5S6 13 6.5 9.5 7.5 3.5 10 3.5Z"/><path d="M9 16c-1.5 1-1.5 3.5.5 4.2s3.5-.3 3.3-2c-.2-1-1-1-1.3-2.2"/><path d="M16.5 17.5c-1.5-.5-1.5-2.5 0-3 1.5-.3 2.3.8 1.8 1.8.8 0 1.5 1 .8 1.8-.6.6-1.6.4-2.6-.6Z"/>
    </svg>
  );
}

export default HatDieuBinhPhuocIcon;
