// Hội Gióng line icon (Phù Đổng · Sóc Sơn · Hà Nội), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HoiGiongIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hội Gióng". */
  title?: string;
};

/** Hội Gióng, Phù Đổng · Sóc Sơn · Hà Nội. Line icon on the 24 px grid. */
export function HoiGiongIcon({ size = 24, color, strokeWidth = 1.75, title = "Hội Gióng", ...props }: HoiGiongIconProps) {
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
      <path d="M10.4 21c.3-3.4 1.4-6 3.4-8l5 1.6c1 .3 1.9-.5 1.7-1.5l-.3-1.3-3.6-5.2-.4-2.8-1.8 2.2c-2.8.6-5 2.6-6.2 5.6-.8 2-1.2 5.4-1.4 9.4"/><path d="M7.4 8.6c-1.6 0-2.6-1-3-2.4M6.2 12c-1.6.2-2.8-.6-3.6-1.8M5.8 15.6c-1.4.4-2.6 0-3.4-1"/><path d="M2.6 21h20"/><circle cx="16.2" cy="8.8" r=".4" fill="currentColor"/>
    </svg>
  );
}

export default HoiGiongIcon;
