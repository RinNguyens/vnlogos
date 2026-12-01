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
      <path d="M3.4 18.6l15-9.4c1-.6 2.2-.4 2.8.6s.4 2.2-.6 2.8l-15 9.4c-1 .6-2.2.4-2.8-.6s-.4-2.2.6-2.8Z"/><path d="M6 19.6l13.6-8.4"/><path d="M8.6 16.6l1.2 2M13.6 13.4l1.2 2"/><path d="M17 2v2.6"/><ellipse cx="17" cy="7" rx="2.2" ry="2.6"/>
    </svg>
  );
}

export default DanChapiRaglaiIcon;
