// Đàn nguyệt line icon (Nhạc cụ dân tộc Việt · Nhạc cụ Việt), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DanNguyetIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đàn nguyệt". */
  title?: string;
};

/** Đàn nguyệt, Nhạc cụ dân tộc Việt · Nhạc cụ Việt. Line icon on the 24 px grid. */
export function DanNguyetIcon({ size = 24, color, strokeWidth = 1.75, title = "Đàn nguyệt", ...props }: DanNguyetIconProps) {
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
      <circle cx="10" cy="18" r="3.8"/><path d="M9.4 19.7L14.5 4.1"/><path d="M14.5 4.1L15.3 3.9L15.4 2.9L15 2.6L14.5 2.6L14 3.5Z"/><path d="M10.3 4.6L14.1 5.3L17.6 7"/><path d="M12 8.1L14.1 8.8M11.1 11L13.2 11.7"/><path d="M8 19.2L10.9 20.2"/>
    </svg>
  );
}

export default DanNguyetIcon;
