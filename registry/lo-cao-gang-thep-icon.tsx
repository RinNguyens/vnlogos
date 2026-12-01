// Lò cao Gang thép line icon (Lưu Xá · Thái Nguyên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type LoCaoGangThepIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Lò cao Gang thép". */
  title?: string;
};

/** Lò cao Gang thép, Lưu Xá · Thái Nguyên. Line icon on the 24 px grid. */
export function LoCaoGangThepIcon({ size = 24, color, strokeWidth = 1.75, title = "Lò cao Gang thép", ...props }: LoCaoGangThepIconProps) {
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
      <path d="M9 21l.6-8c0-1.6.6-2.8 1.4-4V4h3v5c.8 1.2 1.4 2.4 1.4 4l.6 8"/><path d="M10.4 3h4.2"/><path d="M14 6h4.6v15"/><path d="M10.2 18.4C8 19.8 5 20 2.4 20.6"/><path d="M4 21h18"/>
    </svg>
  );
}

export default LoCaoGangThepIcon;
