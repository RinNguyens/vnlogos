// Đàn đá Đắk Sơn line icon (Đắk Song · Lâm Đồng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DanDaDakSonIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đàn đá Đắk Sơn". */
  title?: string;
};

/** Đàn đá Đắk Sơn, Đắk Song · Lâm Đồng. Line icon on the 24 px grid. */
export function DanDaDakSonIcon({ size = 24, color, strokeWidth = 1.75, title = "Đàn đá Đắk Sơn", ...props }: DanDaDakSonIconProps) {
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
      <path d="M2 4h20"/><path d="M4 6.4h3v12H4ZM9 6.4h3v10.4H9ZM14 6.4h2.8v8.8H14ZM18.8 6.4h2.6v7.2h-2.6Z"/><path d="M5.4 4v2.4M10.4 4v2.4M15.4 4v2.4M20 4v2.4"/><path d="M3 21h10"/>
    </svg>
  );
}

export default DanDaDakSonIcon;
