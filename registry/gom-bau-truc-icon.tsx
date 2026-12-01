// Gốm Bàu Trúc line icon (Ninh Phước · Khánh Hoà), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type GomBauTrucIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Gốm Bàu Trúc". */
  title?: string;
};

/** Gốm Bàu Trúc, Ninh Phước · Khánh Hoà. Line icon on the 24 px grid. */
export function GomBauTrucIcon({ size = 24, color, strokeWidth = 1.75, title = "Gốm Bàu Trúc", ...props }: GomBauTrucIconProps) {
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
      <path d="M9 3h6c0 1-.4 1.8-.8 2.6 3.6 1.4 5.6 4.4 5.4 8-.2 3.6-3 6.4-7.6 6.4s-7.4-2.8-7.6-6.4c-.2-3.6 1.8-6.6 5.4-8C9.4 4.8 9 4 9 3Z"/><path d="M5.4 12.4c4.4-1.2 8.8-1.2 13.2 0"/><path d="M8.6 3h6.8"/>
    </svg>
  );
}

export default GomBauTrucIcon;
