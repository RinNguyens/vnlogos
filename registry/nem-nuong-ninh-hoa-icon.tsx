// Nem nướng Ninh Hoà line icon (Ninh Hoà · Khánh Hoà), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NemNuongNinhHoaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nem nướng Ninh Hoà". */
  title?: string;
};

/** Nem nướng Ninh Hoà, Ninh Hoà · Khánh Hoà. Line icon on the 24 px grid. */
export function NemNuongNinhHoaIcon({ size = 24, color, strokeWidth = 1.75, title = "Nem nướng Ninh Hoà", ...props }: NemNuongNinhHoaIconProps) {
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
      <path d="M2 15.4L21 5"/><path d="M7 13.2l7-3.8"/><path d="M3.4 19L22 8.6"/><path d="M8.4 16.8l7-3.8"/><path d="M2 20.4c3 1.2 16 1.2 20-1"/>
    </svg>
  );
}

export default NemNuongNinhHoaIcon;
