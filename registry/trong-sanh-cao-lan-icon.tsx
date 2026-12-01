// Trống sành Cao Lan line icon (Sơn Dương · Yên Sơn · Tuyên Quang), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type TrongSanhCaoLanIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Trống sành Cao Lan". */
  title?: string;
};

/** Trống sành Cao Lan, Sơn Dương · Yên Sơn · Tuyên Quang. Line icon on the 24 px grid. */
export function TrongSanhCaoLanIcon({ size = 24, color, strokeWidth = 1.75, title = "Trống sành Cao Lan", ...props }: TrongSanhCaoLanIconProps) {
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
      <path d="M3.4 12c0-2.6.7-4.6 1.6-4.6s1.6 2 1.6 4.6-.7 4.6-1.6 4.6-1.6-2-1.6-4.6Z"/><path d="M5 7.4c3.4.4 5.6 2.6 7.2 2.6 2 0 3.8-1.2 6.4-1.4M5 16.6c3.4-.4 5.6-2.6 7.2-2.6 2 0 3.8 1.2 6.4 1.4"/><path d="M17.6 12c0-1.8.5-3.4 1.2-3.4s1.2 1.6 1.2 3.4-.5 3.4-1.2 3.4-1.2-1.6-1.2-3.4Z"/><path d="M6.4 6.4c3-3.4 9-3.4 12 1.4"/><path d="M17.2 21l3.6-4"/>
    </svg>
  );
}

export default TrongSanhCaoLanIcon;
