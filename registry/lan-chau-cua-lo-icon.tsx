// Đảo Lan Châu · Cửa Lò line icon (Cửa Lò · Nghệ An), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type LanChauCuaLoIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đảo Lan Châu · Cửa Lò". */
  title?: string;
};

/** Đảo Lan Châu · Cửa Lò, Cửa Lò · Nghệ An. Line icon on the 24 px grid. */
export function LanChauCuaLoIcon({ size = 24, color, strokeWidth = 1.75, title = "Đảo Lan Châu · Cửa Lò", ...props }: LanChauCuaLoIconProps) {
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
      <path d="M2 17c.6-4.4 2.6-7.4 5.6-7.6 2.6-.2 4.2 2 5 5"/><path d="M4.4 10c-.4-1.6.6-3 2-2.6.6-1 2-.8 2.2.4"/><path d="M14.4 12.6c.6-1.6 2-2 3-1 .4-.8 1.4-.6 1.6.4M20 12.6c.4-.8 1-.8 1.4 0"/><path d="M12 13h10"/><path d="M2 19.4c6-1.6 14-1.6 20 0"/><path d="M13.6 21.4c0 .8 5.2.8 5.2 0"/>
    </svg>
  );
}

export default LanChauCuaLoIcon;
