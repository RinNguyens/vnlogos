// Mẫu Sơn line icon (Mẫu Sơn · Lạng Sơn), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type MauSonIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Mẫu Sơn". */
  title?: string;
};

/** Mẫu Sơn, Mẫu Sơn · Lạng Sơn. Line icon on the 24 px grid. */
export function MauSonIcon({ size = 24, color, strokeWidth = 1.75, title = "Mẫu Sơn", ...props }: MauSonIconProps) {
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
      <path d="M3 13c1.6-4.4 3.4-6.6 5-6.6 1.2 0 2 1 2.8 2.4 1.4-3.2 3-5 4.6-5 2 0 3.8 3.4 5.6 9.2"/><path d="M2 14.6c2.4-1.4 4.6-1.4 7 0s4.6 1.4 7 0 4.6-1.4 6 0"/><path d="M4 18.6c2.4-1.2 4.6-1.2 7 0s4.6 1.2 7 0"/>
    </svg>
  );
}

export default MauSonIcon;
