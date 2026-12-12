// Đàn tranh line icon (Nhạc cụ dân tộc Việt · Nhạc cụ Việt), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DanTranhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đàn tranh". */
  title?: string;
};

/** Đàn tranh, Nhạc cụ dân tộc Việt · Nhạc cụ Việt. Line icon on the 24 px grid. */
export function DanTranhIcon({ size = 24, color, strokeWidth = 1.75, title = "Đàn tranh", ...props }: DanTranhIconProps) {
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
      <path d="M4.6 6.2 19.6 8.6c1.6.2 2.4 1.6 2 3.4-.4 1.6-.4 2.2-2 2.4L4.6 17.8C1.8 17.6 1.8 6.4 4.6 6.2Z"/><path d="M4.6 9.8 19.2 10.8M4.6 14.2l14.6-1"/><path d="M6.3 11.4L7.6 8.6L8.9 11.4M11.4 15.2L12.6 12.6L13.8 15.2"/>
    </svg>
  );
}

export default DanTranhIcon;
