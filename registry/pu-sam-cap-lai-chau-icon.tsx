// Pu Sam Cáp line icon (gần TP Lai Châu cũ · Lai Châu), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type PuSamCapLaiChauIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Pu Sam Cáp". */
  title?: string;
};

/** Pu Sam Cáp, gần TP Lai Châu cũ · Lai Châu. Line icon on the 24 px grid. */
export function PuSamCapLaiChauIcon({ size = 24, color, strokeWidth = 1.75, title = "Pu Sam Cáp", ...props }: PuSamCapLaiChauIconProps) {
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
      <path d="M2 19.4c0-5 1.2-8.4 3.8-8.4s3.6 3.4 3.6 8.4"/><path d="M7.6 19.4C7.4 11 9 4.6 12 4.6s4.6 6.4 4.4 14.8"/><path d="M14.6 19.4c0-4.4 1.2-7.4 3.6-7.4S22 15 22 19.4"/><path d="M11 19.4v-2a1 1 0 0 1 2 0v2"/><path d="M2 19.4h20"/>
    </svg>
  );
}

export default PuSamCapLaiChauIcon;
