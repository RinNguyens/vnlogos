// Ngọ Môn line icon (Hoàng thành Huế · Huế), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NgoMonHueIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Ngọ Môn". */
  title?: string;
};

/** Ngọ Môn, Hoàng thành Huế · Huế. Line icon on the 24 px grid. */
export function NgoMonHueIcon({ size = 24, color, strokeWidth = 1.75, title = "Ngọ Môn", ...props }: NgoMonHueIconProps) {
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
      <path d="M2 21h20"/><path d="M3 21v-7h18v7"/><path d="M7.6 14v7M16.4 14v7"/><path d="M10.6 21v-2.4a1.4 1.4 0 0 1 2.8 0V21"/><path d="M2.4 12.4c1.6 0 2.8-.6 3.4-1.8h12.4c.6 1.2 1.8 1.8 3.4 1.8Z"/><path d="M5 12.4V14M19 12.4V14"/><path d="M8.2 8.4c1.2 0 2-.6 2.4-1.6h2.8c.4 1 1.2 1.6 2.4 1.6Z"/><path d="M9.6 8.4v2.2M14.4 8.4v2.2"/>
    </svg>
  );
}

export default NgoMonHueIcon;
