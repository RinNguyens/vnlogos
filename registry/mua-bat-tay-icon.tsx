// Múa bát Tày line icon (Thái Nguyên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type MuaBatTayIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Múa bát Tày". */
  title?: string;
};

/** Múa bát Tày, Thái Nguyên. Line icon on the 24 px grid. */
export function MuaBatTayIcon({ size = 24, color, strokeWidth = 1.75, title = "Múa bát Tày", ...props }: MuaBatTayIconProps) {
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
      <path d="M2.6 13.4l8.2-1.8c.4 2.6-1 4.4-3.2 4.9s-4.4-.5-5-3.1Z"/><path d="M13.2 11.6l8.2 1.8c-.6 2.6-2.8 3.6-5 3.1s-3.6-2.3-3.2-4.9Z"/><path d="M3 4.4l3.6 6.2M5 3.4l3 6.8M21 4.4l-3.6 6.2M19 3.4l-3 6.8"/><path d="M2 21h20"/>
    </svg>
  );
}

export default MuaBatTayIcon;
