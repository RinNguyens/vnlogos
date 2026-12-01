// Dinh Độc Lập line icon (Quận 1 cũ · TP. Hồ Chí Minh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DinhDocLapIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Dinh Độc Lập". */
  title?: string;
};

/** Dinh Độc Lập, Quận 1 cũ · TP. Hồ Chí Minh. Line icon on the 24 px grid. */
export function DinhDocLapIcon({ size = 24, color, strokeWidth = 1.75, title = "Dinh Độc Lập", ...props }: DinhDocLapIconProps) {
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
      <path d="M2.5 8.5h19"/><path d="M4 8.5V17h16V8.5"/><path d="M7.5 11v3.5M10.5 11v3.5M13.5 11v3.5M16.5 11v3.5"/><path d="M9 8.5V6h6v2.5"/><path d="M3 20.5c3-1.5 15-1.5 18 0"/>
    </svg>
  );
}

export default DinhDocLapIcon;
