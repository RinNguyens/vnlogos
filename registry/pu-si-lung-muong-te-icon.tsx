// Pu Si Lung line icon (Pa Vệ Sủ cũ · Mường Tè cũ · Lai Châu), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type PuSiLungMuongTeIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Pu Si Lung". */
  title?: string;
};

/** Pu Si Lung, Pa Vệ Sủ cũ · Mường Tè cũ · Lai Châu. Line icon on the 24 px grid. */
export function PuSiLungMuongTeIcon({ size = 24, color, strokeWidth = 1.75, title = "Pu Si Lung", ...props }: PuSiLungMuongTeIconProps) {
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
      <path d="M2 17 C5 12 8.6 9.6 12 9.4c3.6-.2 7 2.8 10 7.6"/><path d="M10.6 9.6V4.4L12 3l1.4 1.4v5.2"/><path d="M2 21c1.5-1.4 3.5-1.4 5 0 1.5-1.4 3.5-1.4 5 0 1.5-1.4 3.5-1.4 5 0 1.5-1.4 3.5-1.4 5 0"/>
    </svg>
  );
}

export default PuSiLungMuongTeIcon;
