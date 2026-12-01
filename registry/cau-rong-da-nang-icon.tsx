// Cầu Rồng line icon (Sông Hàn · Đà Nẵng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CauRongDaNangIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cầu Rồng". */
  title?: string;
};

/** Cầu Rồng, Sông Hàn · Đà Nẵng. Line icon on the 24 px grid. */
export function CauRongDaNangIcon({ size = 24, color, strokeWidth = 1.75, title = "Cầu Rồng", ...props }: CauRongDaNangIconProps) {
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
      <path d="M2 16h20"/><path d="M2 16c1.4 0 2-4.6 4-4.6S8.6 16 10 16s2-4.6 4-4.6S16.6 16 18 16"/><path d="M18 16c.4-2.4 1.4-4.2 3-4.6"/><path d="M21 11.4l1.4-.8"/><path d="M5 16v3M12 16v3M19 16v3"/>
    </svg>
  );
}

export default CauRongDaNangIcon;
