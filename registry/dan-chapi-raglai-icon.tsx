// Đàn chapi line icon (Bác Ái · Khánh Hoà), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DanChapiRaglaiIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đàn chapi". */
  title?: string;
};

/** Đàn chapi, Bác Ái · Khánh Hoà. Line icon on the 24 px grid. */
export function DanChapiRaglaiIcon({ size = 24, color, strokeWidth = 1.75, title = "Đàn chapi", ...props }: DanChapiRaglaiIconProps) {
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
      <path d="M3.57 18.27l14.7-9.21c0.98-0.59 2.16-0.4 2.75 0.58s0.39 2.16-0.59 2.75l-14.7 9.21c-0.98 0.59-2.16 0.39-2.75-0.59s-0.39-2.15 0.59-2.74Z"/><path d="M6.12 19.25l13.33-8.23"/><path d="M8.67 16.31l1.17 1.96M13.57 13.17l1.17 1.96"/><path d="M16.9 2v2.55"/><ellipse cx="16.9" cy="6.9" rx="2.16" ry="2.55"/>
    </svg>
  );
}

export default DanChapiRaglaiIcon;
