// Hang Múa line icon (Hoa Lư · Ninh Bình mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HangMuaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hang Múa". */
  title?: string;
};

/** Hang Múa, Hoa Lư · Ninh Bình mới. Line icon on the 24 px grid. */
export function HangMuaIcon({ size = 24, color, strokeWidth = 1.75, title = "Hang Múa", ...props }: HangMuaIconProps) {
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
      <path d="M2.5 20C4 14 6.5 9 9.5 6.5c1.5-1.2 3-.5 4 1.5 1-1.6 2-2.2 3.1-2.2 2 0 4 6.2 4.9 14.2"/><path d="M4.6 17.2c1-1 .8-2.2 1.8-3s.6-2.2 1.6-3 .7-2 1.6-2.6"/><path d="M14.8 4.6c.6 0 1.2-.5 1.5-1.2h.6c.3.7.9 1.2 1.5 1.2"/><path d="M2 20h20"/>
    </svg>
  );
}

export default HangMuaIcon;
