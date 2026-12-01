// Hòn Trống Mái · Sầm Sơn line icon (núi Trường Lệ, Sầm Sơn · Thanh Hoá), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HonTrongMaiSamSonIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hòn Trống Mái · Sầm Sơn". */
  title?: string;
};

/** Hòn Trống Mái · Sầm Sơn, núi Trường Lệ, Sầm Sơn · Thanh Hoá. Line icon on the 24 px grid. */
export function HonTrongMaiSamSonIcon({ size = 24, color, strokeWidth = 1.75, title = "Hòn Trống Mái · Sầm Sơn", ...props }: HonTrongMaiSamSonIconProps) {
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
      <path d="M2 18.4c3-2 7-2.8 10-2.8s7 .8 10 2.8"/><path d="M5.6 16c-.4-2.2.8-3.8 2.8-3.8s3 1.6 2.6 3.8"/><path d="M10.6 15.8c-.8-3.8 1.4-7.8 4.6-7.8 2.4 0 3.8 2 3.2 4.6-.6 2-2.2 3.2-4 3.2"/><path d="M2.4 21.2h4M9.6 21.2h5M17.6 21.2h4"/>
    </svg>
  );
}

export default HonTrongMaiSamSonIcon;
