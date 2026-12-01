// Hội đua bò Bảy Núi line icon (Tri Tôn · Tịnh Biên · An Giang), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DuaBoBayNuiIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hội đua bò Bảy Núi". */
  title?: string;
};

/** Hội đua bò Bảy Núi, Tri Tôn · Tịnh Biên · An Giang. Line icon on the 24 px grid. */
export function DuaBoBayNuiIcon({ size = 24, color, strokeWidth = 1.75, title = "Hội đua bò Bảy Núi", ...props }: DuaBoBayNuiIconProps) {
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
      <path d="M9 12.6c0-1.8 1.8-2.8 4.4-2.8 2.4 0 4 .6 5 1.6l2.6 1.2c.4.6 0 1.2-.6 1l-1.8-.4c-1 1-2.6 1.4-4.6 1.4-2.6 0-5-.8-5-2Z"/><path d="M18.4 10.8c.6-1 1.4-1.6 2.2-1.6"/><path d="M16 14.2l2 4M11 14.4l-2 4"/><path d="M2 19h7"/><path d="M5 19l1-5 2-2"/><circle cx="8.6" cy="10.4" r="1"/><path d="M9 13l1 .4"/><path d="M3 5l2.4-2.4L7.6 5l2-1.6L12 6"/>
    </svg>
  );
}

export default DuaBoBayNuiIcon;
