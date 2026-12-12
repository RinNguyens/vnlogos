// Sáo trúc line icon (Nhạc cụ dân tộc Việt · Nhạc cụ Việt), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type SaoTrucIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Sáo trúc". */
  title?: string;
};

/** Sáo trúc, Nhạc cụ dân tộc Việt · Nhạc cụ Việt. Line icon on the 24 px grid. */
export function SaoTrucIcon({ size = 24, color, strokeWidth = 1.75, title = "Sáo trúc", ...props }: SaoTrucIconProps) {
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
      <path d="M2.4 15.7L17.9 3.6A3 .9 52 0 1 21.6 8.3L6.1 20.4"/><path d="M2.4 15.7A3 1.2 52 1 0 6.1 20.4A3 1.2 52 1 0 2.4 15.7Z"/><path d="M13.4 6.6L17.6 12"/><circle cx="7.2" cy="15.8" r=".6"/><circle cx="10.3" cy="13.4" r=".6"/><circle cx="13.3" cy="11" r=".6"/><circle cx="17.5" cy="7.7" r=".8"/>
    </svg>
  );
}

export default SaoTrucIcon;
