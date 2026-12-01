// Khóm Cầu Đúc line icon (Hoả Tiến · Vị Thanh · Cần Thơ), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type KhomCauDucIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Khóm Cầu Đúc". */
  title?: string;
};

/** Khóm Cầu Đúc, Hoả Tiến · Vị Thanh · Cần Thơ. Line icon on the 24 px grid. */
export function KhomCauDucIcon({ size = 24, color, strokeWidth = 1.75, title = "Khóm Cầu Đúc", ...props }: KhomCauDucIconProps) {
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
      <path d="M11 9c-3 .4-3.6 4-3.4 7 .2 3 1.4 5 3.4 5s3.2-2 3.4-5c.2-3-.4-6.6-3.4-7Z"/><path d="M8.4 12.4l5.4 5M13.6 12.4l-5.4 5"/><path d="M11 9 8.6 4l2 2 .4-4 .8 4 2-2.4L12 9"/><path d="M2 21.5h20"/><ellipse cx="19" cy="19" rx="3" ry="1.4"/>
    </svg>
  );
}

export default KhomCauDucIcon;
