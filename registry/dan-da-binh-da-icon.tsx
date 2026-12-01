// Đàn đá Bình Đa line icon (An Bình, Biên Hoà cũ · Đồng Nai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DanDaBinhDaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đàn đá Bình Đa". */
  title?: string;
};

/** Đàn đá Bình Đa, An Bình, Biên Hoà cũ · Đồng Nai. Line icon on the 24 px grid. */
export function DanDaBinhDaIcon({ size = 24, color, strokeWidth = 1.75, title = "Đàn đá Bình Đa", ...props }: DanDaBinhDaIconProps) {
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
      <path d="M3 21V3.5M21 21V3.5M2 3.5h20"/><path d="M5.5 7.5c4 1 9 1 13 0M6.5 11.5c3.5.8 7.5.8 11 0M7.5 15.5c3 .7 6 .7 9 0"/><path d="M8 3.5v4M16 3.5v4"/>
    </svg>
  );
}

export default DanDaBinhDaIcon;
