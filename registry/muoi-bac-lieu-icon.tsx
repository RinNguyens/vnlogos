// Muối Bạc Liêu line icon (Đông Hải · Hoà Bình · Cà Mau), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type MuoiBacLieuIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Muối Bạc Liêu". */
  title?: string;
};

/** Muối Bạc Liêu, Đông Hải · Hoà Bình · Cà Mau. Line icon on the 24 px grid. */
export function MuoiBacLieuIcon({ size = 24, color, strokeWidth = 1.75, title = "Muối Bạc Liêu", ...props }: MuoiBacLieuIconProps) {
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
      <path d="M8 17l5-9 5 9Z"/><path d="M2 17h20"/><path d="M2 20.5h20"/><path d="M3 16 7.4 4"/><path d="M1.6 15.4l3 1.2"/>
    </svg>
  );
}

export default MuoiBacLieuIcon;
