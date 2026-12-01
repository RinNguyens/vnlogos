// Phở Hà Nội line icon (Hà Nội), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type PhoHaNoiIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Phở Hà Nội". */
  title?: string;
};

/** Phở Hà Nội, Hà Nội. Line icon on the 24 px grid. */
export function PhoHaNoiIcon({ size = 24, color, strokeWidth = 1.75, title = "Phở Hà Nội", ...props }: PhoHaNoiIconProps) {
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
      <path d="M3 11h18c0 4.4-4 7.6-9 7.6S3 15.4 3 11Z"/><path d="M9.4 18.4l.5 2.2h4.2l.5-2.2"/><path d="M13.6 10 18.2 2.6M16 10l4.2-6.8"/><path d="M7.4 8.2c-.8-1 .8-1.6 0-2.8M10.4 8c-.8-1 .8-1.6 0-2.8"/>
    </svg>
  );
}

export default PhoHaNoiIcon;
