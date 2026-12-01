// Núi Chúa line icon (Ninh Hải · Khánh Hoà), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NuiChuaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Núi Chúa". */
  title?: string;
};

/** Núi Chúa, Ninh Hải · Khánh Hoà. Line icon on the 24 px grid. */
export function NuiChuaIcon({ size = 24, color, strokeWidth = 1.75, title = "Núi Chúa", ...props }: NuiChuaIconProps) {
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
      <path d="M2 7c2-2.4 4-3.4 6-2.6 1.6-1.6 4-2 6-.4 2-.4 4.6.6 8 3"/><path d="M2 21h20"/><path d="M4 17c0-3.4 3-6 7-6s7 2.6 7 6Z"/><path d="M18 15.4c1-1 2.4-1.4 3.4-.6.4.8-.4 1.6-1.6 1.6H18"/><path d="M6 17l-1.4 2.4M15 17l1.4 2.4"/><path d="M8 13l1.4 4M14 13l-1.4 4"/>
    </svg>
  );
}

export default NuiChuaIcon;
