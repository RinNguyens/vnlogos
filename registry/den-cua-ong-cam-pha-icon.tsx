// Đền Cửa Ông line icon (Cửa Ông, Cẩm Phả · Quảng Ninh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DenCuaOngCamPhaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đền Cửa Ông". */
  title?: string;
};

/** Đền Cửa Ông, Cửa Ông, Cẩm Phả · Quảng Ninh. Line icon on the 24 px grid. */
export function DenCuaOngCamPhaIcon({ size = 24, color, strokeWidth = 1.75, title = "Đền Cửa Ông", ...props }: DenCuaOngCamPhaIconProps) {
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
      <path d="M2 18c1-6.6 4.2-11 8.4-11.6 4.2-.6 7 3.4 8.2 11.6"/><path d="M8.6 18c-.8-1.8 2.2-3 1-4.6-.8-1.2 1.6-2.4.8-4"/><path d="M7.4 6c.8 0 1.4-.6 1.8-1.6h3.2c.4 1 1 1.6 1.8 1.6Z"/><path d="M2 21h20M18.6 18h3.4"/>
    </svg>
  );
}

export default DenCuaOngCamPhaIcon;
