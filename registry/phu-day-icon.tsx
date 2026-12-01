// Phủ Dầy line icon (Vụ Bản · Ninh Bình mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type PhuDayIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Phủ Dầy". */
  title?: string;
};

/** Phủ Dầy, Vụ Bản · Ninh Bình mới. Line icon on the 24 px grid. */
export function PhuDayIcon({ size = 24, color, strokeWidth = 1.75, title = "Phủ Dầy", ...props }: PhuDayIconProps) {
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
      <path d="M12 18 8.4 8.13A10.5 10.5 0 0 1 15.6 8.13Z"/><path d="M12 18 2.9 12.75A10.5 10.5 0 0 1 8.4 8.13"/><path d="M15.6 8.13A10.5 10.5 0 0 1 21.1 12.75L12 18"/><path d="M9.6 11.4a7 7 0 0 1 4.8 0"/><path d="M12 18v3.5"/>
    </svg>
  );
}

export default PhuDayIcon;
