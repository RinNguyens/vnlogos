// Hồ Cấm Sơn line icon (Lục Ngạn · Bắc Ninh mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HoCamSonLucNganIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hồ Cấm Sơn". */
  title?: string;
};

/** Hồ Cấm Sơn, Lục Ngạn · Bắc Ninh mới. Line icon on the 24 px grid. */
export function HoCamSonLucNganIcon({ size = 24, color, strokeWidth = 1.75, title = "Hồ Cấm Sơn", ...props }: HoCamSonLucNganIconProps) {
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
      <path d="M2 9c2-1 3 .6 5-.8 1-2.8.4-4.8 2-5.8 1.4 1.6 1 4 3 4.4 1.8-1.4 2.6-3.2 4.4-3 .4 2.6-.6 4.4 1.4 5 2-.8 3-2 4.2-1.6v6c-2-.6-3 .8-5 .6-1.4 2-.6 4.4-2.2 5.6-1.6-1.6-1.4-3.8-3.4-4.4-1.6 1.6-2.6 3.8-4.6 3.4.2-2.2 1.2-4-.6-4.8-2 .6-3.4-.6-4.2.2Z"/><circle cx="8.6" cy="11.6" r="1.2"/><circle cx="15.2" cy="11" r="1.2"/>
    </svg>
  );
}

export default HoCamSonLucNganIcon;
