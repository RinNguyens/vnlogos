// Ải Chi Lăng line icon (Chi Lăng · Lạng Sơn), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type AiChiLangIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Ải Chi Lăng". */
  title?: string;
};

/** Ải Chi Lăng, Chi Lăng · Lạng Sơn. Line icon on the 24 px grid. */
export function AiChiLangIcon({ size = 24, color, strokeWidth = 1.75, title = "Ải Chi Lăng", ...props }: AiChiLangIconProps) {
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
      <path d="M2 4c3 .4 5 2.6 6 6s1.4 7 1.6 11"/><path d="M22 4c-3 .4-5 2.6-6 6s-1.4 7-1.6 11"/><path d="M8.8 8.4 12 5.4l3.2 3"/><path d="M11.6 13c1 1.4-.6 2.6.2 4s-.4 2.6 0 4"/>
    </svg>
  );
}

export default AiChiLangIcon;
