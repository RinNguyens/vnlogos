// Đàn nhị line icon (Nhạc cụ dân tộc Việt · Nhạc cụ Việt), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DanNhiIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đàn nhị". */
  title?: string;
};

/** Đàn nhị, Nhạc cụ dân tộc Việt · Nhạc cụ Việt. Line icon on the 24 px grid. */
export function DanNhiIcon({ size = 24, color, strokeWidth = 1.75, title = "Đàn nhị", ...props }: DanNhiIconProps) {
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
      <path d="M12 17.4V5.4c0-1.8-.8-3-2.2-3-1.1 0-1.8.9-1.6 1.8"/><path d="M12.8 6.8l1.8-.4c.8-.2 1.6.1 1.6.7s-.8.9-1.6.7ZM12.8 10.4l1.8-.4c.8-.2 1.6.1 1.6.7s-.8.9-1.6.7Z"/><path d="M9.4 17.4h5.2l1 1.2v1.6l-1 1.2H9.4l-1-1.2v-1.6Z"/><path d="M3 10.6l7.8 3.6M13.2 15.3l7.8 3.6"/>
    </svg>
  );
}

export default DanNhiIcon;
