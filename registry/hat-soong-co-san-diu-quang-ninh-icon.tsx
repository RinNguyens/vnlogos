// Hát Soọng cô line icon (Hạ Long, Cẩm Phả, Vân Đồn, Tiên Yên · Quảng Ninh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HatSoongCoSanDiuQuangNinhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hát Soọng cô". */
  title?: string;
};

/** Hát Soọng cô, Hạ Long, Cẩm Phả, Vân Đồn, Tiên Yên · Quảng Ninh. Line icon on the 24 px grid. */
export function HatSoongCoSanDiuQuangNinhIcon({ size = 24, color, strokeWidth = 1.75, title = "Hát Soọng cô", ...props }: HatSoongCoSanDiuQuangNinhIconProps) {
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
      <path d="M10.9 4.6L12.5 2l1.6 2.6"/><path d="M10.1 5.2c0-1 4.8-1 4.8 0l-0.6 1.6h-3.6Z"/><path d="M10.1 8.4h4.8l3.2 2.8-1.4 1.4-1.2-1L16.1 20H8.9l0.6-8.4-1.2 1-1.4-1.4Z"/><path d="M9.7 14h5.6"/><path d="M3.5 9V4.6l3-0.8V8"/><circle cx="2.9" cy="9.2" r=".9"/><circle cx="5.9" cy="8.4" r=".9"/><path d="M5.5 22h14"/>
    </svg>
  );
}

export default HatSoongCoSanDiuQuangNinhIcon;
