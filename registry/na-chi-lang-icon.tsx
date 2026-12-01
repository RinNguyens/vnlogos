// Na Chi Lăng line icon (Chi Lăng · Lạng Sơn), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NaChiLangIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Na Chi Lăng". */
  title?: string;
};

/** Na Chi Lăng, Chi Lăng · Lạng Sơn. Line icon on the 24 px grid. */
export function NaChiLangIcon({ size = 24, color, strokeWidth = 1.75, title = "Na Chi Lăng", ...props }: NaChiLangIconProps) {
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
      <path d="M10 5.6c-4 0-6.4 3.4-6 7.4.4 4 3 7 6.6 7s6-3 6.2-7c.2-4-2.6-7.4-6.8-7.4Z"/><path d="M6 10.4c1.4.8 2.4.8 3.6 0 1.2.8 2.4.8 3.6 0M5.4 14.4c1.4.8 2.6.8 3.8 0 1.2.8 2.6.8 3.8 0M7 18c1.2.6 2.2.6 3.4 0 1.2.6 2.2.6 3.2 0"/><path d="M10 5.6c0-1.4.6-2.4 1.6-3"/>
    </svg>
  );
}

export default NaChiLangIcon;
