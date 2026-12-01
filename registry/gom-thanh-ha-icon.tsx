// Gốm Thanh Hà line icon (Hội An cũ · Đà Nẵng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type GomThanhHaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Gốm Thanh Hà". */
  title?: string;
};

/** Gốm Thanh Hà, Hội An cũ · Đà Nẵng. Line icon on the 24 px grid. */
export function GomThanhHaIcon({ size = 24, color, strokeWidth = 1.75, title = "Gốm Thanh Hà", ...props }: GomThanhHaIconProps) {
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
      <path d="M3 18c0 1.6 4 3 9 3s9-1.4 9-3-4-3-9-3-9 1.4-9 3Z"/><path d="M8.4 16c-1.6-2.2-1.6-5 .6-6.6 .4-1 .2-2.2-.6-3h7.2c-.8.8-1 2-.6 3 2.2 1.6 2.2 4.4.6 6.6"/><path d="M4 12l2.4 1M20 12l-2.4 1"/>
    </svg>
  );
}

export default GomThanhHaIcon;
