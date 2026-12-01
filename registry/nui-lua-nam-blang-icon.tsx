// Núi lửa Nâm B'Lang line icon (Krông Nô · Lâm Đồng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NuiLuaNamBlangIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Núi lửa Nâm B'Lang". */
  title?: string;
};

/** Núi lửa Nâm B'Lang, Krông Nô · Lâm Đồng. Line icon on the 24 px grid. */
export function NuiLuaNamBlangIcon({ size = 24, color, strokeWidth = 1.75, title = "Núi lửa Nâm B'Lang", ...props }: NuiLuaNamBlangIconProps) {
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
      <path d="M2 17c3-1.4 5-5 7-9 .6-1 5.4-1 6 0 2 4 4 7.6 7 9-5 1.4-15 1.4-20 0Z"/><ellipse cx="12" cy="8.4" rx="3.4" ry="1.2"/><path d="M14.4 9.2l1 2"/><path d="M2 21h20M8 21l1-3M15 21l1-3"/>
    </svg>
  );
}

export default NuiLuaNamBlangIcon;
