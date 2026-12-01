// Lang Biang line icon (Lạc Dương · Lâm Đồng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type LangbiangLamVienIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Lang Biang". */
  title?: string;
};

/** Lang Biang, Lạc Dương · Lâm Đồng. Line icon on the 24 px grid. */
export function LangbiangLamVienIcon({ size = 24, color, strokeWidth = 1.75, title = "Lang Biang", ...props }: LangbiangLamVienIconProps) {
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
      <path d="M2 15l5.6-9c.6-.8 1.4-.8 2 0L11 8l1.4-1.6c.6-.6 1.2-.6 1.8 0L22 15"/><path d="M3 11.6c3-.8 6 0 9-.4 3-.4 6-.6 9 .2"/><path d="M7 22l2-5 2 5ZM14 22l2-5 2 5Z"/>
    </svg>
  );
}

export default LangbiangLamVienIcon;
