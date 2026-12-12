// Mỳ Chũ line icon (Nam Dương, Lục Ngạn · Bắc Ninh mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type MyChuLucNganIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Mỳ Chũ". */
  title?: string;
};

/** Mỳ Chũ, Nam Dương, Lục Ngạn · Bắc Ninh mới. Line icon on the 24 px grid. */
export function MyChuLucNganIcon({ size = 24, color, strokeWidth = 1.75, title = "Mỳ Chũ", ...props }: MyChuLucNganIconProps) {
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
      <path d="M3 3.4h18"/><path d="M6.6 3.6v4M9.6 3.6v4.4M12.6 3.6v4M15.6 3.6v4.4M18.4 3.6v4"/><path d="M3 12h18l.9 8H2.1Z"/><rect x="4.6" y="13.6" width="6" height="3" rx="1.2"/><rect x="13.4" y="13.6" width="6" height="3" rx="1.2"/>
    </svg>
  );
}

export default MyChuLucNganIcon;
