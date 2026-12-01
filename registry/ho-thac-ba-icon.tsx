// Hồ Thác Bà line icon (Yên Bình · Lào Cai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HoThacBaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hồ Thác Bà". */
  title?: string;
};

/** Hồ Thác Bà, Yên Bình · Lào Cai. Line icon on the 24 px grid. */
export function HoThacBaIcon({ size = 24, color, strokeWidth = 1.75, title = "Hồ Thác Bà", ...props }: HoThacBaIconProps) {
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
      <path d="M2 13h20"/><path d="M4 13c.6-2.6 2-4 3.6-4s3 1.4 3.6 4"/><path d="M13.6 13c.4-1.8 1.4-2.8 2.6-2.8s2.2 1 2.6 2.8"/><path d="M7 18h6l-1 1.6H8Z"/><path d="M13.6 18.6 18 17"/><path d="M4 21.4h4M15 21.4h5"/>
    </svg>
  );
}

export default HoThacBaIcon;
