// Sâm Ngọc Linh line icon (Núi Ngọc Linh · Quảng Ngãi), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type SamNgocLinhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Sâm Ngọc Linh". */
  title?: string;
};

/** Sâm Ngọc Linh, Núi Ngọc Linh · Quảng Ngãi. Line icon on the 24 px grid. */
export function SamNgocLinhIcon({ size = 24, color, strokeWidth = 1.75, title = "Sâm Ngọc Linh", ...props }: SamNgocLinhIconProps) {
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
      <path d="M2 13h20"/><path d="M12 13V7"/><path d="M12 7L7 5M12 7l5-2M12 7L9 3M12 7l3-4"/><path d="M5 17c3-1.4 5 .8 8-.4s4 .4 6-.6"/><path d="M8 15.6v2.4M12 16v2.4M16 15.4v2.2"/>
    </svg>
  );
}

export default SamNgocLinhIcon;
