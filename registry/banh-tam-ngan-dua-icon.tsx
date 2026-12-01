// Bánh tằm Ngan Dừa line icon (Ngan Dừa · Hồng Dân · Cà Mau), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BanhTamNganDuaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Bánh tằm Ngan Dừa". */
  title?: string;
};

/** Bánh tằm Ngan Dừa, Ngan Dừa · Hồng Dân · Cà Mau. Line icon on the 24 px grid. */
export function BanhTamNganDuaIcon({ size = 24, color, strokeWidth = 1.75, title = "Bánh tằm Ngan Dừa", ...props }: BanhTamNganDuaIconProps) {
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
      <ellipse cx="12" cy="15" rx="10" ry="5.4"/><path d="M6 14c1-1 2 1 3 0s2 1 3 0M6.6 16.6c1-1 2 1 3 0s2 1 3 0"/><path d="M15 14.4h3v2.4h-3Z"/><path d="M3 6l18-2.6M3.4 8.4l18-2.4"/>
    </svg>
  );
}

export default BanhTamNganDuaIcon;
