// Rước thuyền đền Quả Sơn line icon (Bồi Sơn, Đô Lương · Nghệ An), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type LeHoiDenQuaSonIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Rước thuyền đền Quả Sơn". */
  title?: string;
};

/** Rước thuyền đền Quả Sơn, Bồi Sơn, Đô Lương · Nghệ An. Line icon on the 24 px grid. */
export function LeHoiDenQuaSonIcon({ size = 24, color, strokeWidth = 1.75, title = "Rước thuyền đền Quả Sơn", ...props }: LeHoiDenQuaSonIconProps) {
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
      <path d="M2.4 14.4h19.2l-1.8 3c-5.2 1-10.4 1-15.6 0Z"/><path d="M9.8 14.4v-2.6h4.4v2.6"/><path d="M8.4 11.8c1 0 1.6-.6 2-1.6h3.2c.4 1 1 1.6 2 1.6Z"/><path d="M6 14.4V5.6l3.4.8-3.4 1.2M18 14.4V7.2l3.4.8L18 9.2"/><path d="M5.6 17.6 4 21M10 18.2 9 21.4M15 18.2l-1 3.2"/>
    </svg>
  );
}

export default LeHoiDenQuaSonIcon;
