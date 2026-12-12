// Đàn bầu line icon (Nhạc cụ dân tộc Việt · Nhạc cụ Việt), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DanBauIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đàn bầu". */
  title?: string;
};

/** Đàn bầu, Nhạc cụ dân tộc Việt · Nhạc cụ Việt. Line icon on the 24 px grid. */
export function DanBauIcon({ size = 24, color, strokeWidth = 1.75, title = "Đàn bầu", ...props }: DanBauIconProps) {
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
      <path d="M2.4 16.9C8 16.3 14 16.5 20.6 17.5v2.2H4l-1.6-1.4Z"/><path d="M18.2 17.1C18.2 10.9 19 6.7 21.8 3.9"/><path d="M16.6 11.9c-1.5 0-2.4.8-2.4 1.6s.9 1.6 2.4 1.6l3.2-.6v-2l-3.2-.6Z"/><path d="M3.8 16.7v-2.4l10.4-.8"/>
    </svg>
  );
}

export default DanBauIcon;
