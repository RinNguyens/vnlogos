// Rìu Bắc Sơn line icon (Bắc Sơn · Lạng Sơn), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type RiuBacSonIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Rìu Bắc Sơn". */
  title?: string;
};

/** Rìu Bắc Sơn, Bắc Sơn · Lạng Sơn. Line icon on the 24 px grid. */
export function RiuBacSonIcon({ size = 24, color, strokeWidth = 1.75, title = "Rìu Bắc Sơn", ...props }: RiuBacSonIconProps) {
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
      <path d="M5 18c-1.6-3-1.4-8 .6-11 1.6-2.6 4.6-3 5.6-.6 1.4 2.8.8 8-1 11.4-1 1.6-4 1.8-5.2.2Z"/><path d="M5.2 17.6c1.4 1.2 3.6 1.2 5 0"/><path d="M12.6 19.6c0-2 2-3.4 4.6-3.4s4.6 1.2 4.4 3c-.6 1.4-8.4 1.6-9 .4Z"/><path d="M15.2 17l.4 2.6M18.2 16.6l.2 2.8"/>
    </svg>
  );
}

export default RiuBacSonIcon;
