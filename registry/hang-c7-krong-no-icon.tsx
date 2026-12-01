// Hang núi lửa C7 line icon (Krông Nô · Lâm Đồng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HangC7KrongNoIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hang núi lửa C7". */
  title?: string;
};

/** Hang núi lửa C7, Krông Nô · Lâm Đồng. Line icon on the 24 px grid. */
export function HangC7KrongNoIcon({ size = 24, color, strokeWidth = 1.75, title = "Hang núi lửa C7", ...props }: HangC7KrongNoIconProps) {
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
      <path d="M2 21V11C2 6 6.4 3 12 3s10 3 10 8v10"/><path d="M7 21v-6.4c0-2.8 2.2-4.6 5-4.6s5 1.8 5 4.6V21"/><path d="M8.6 14.4c1-1 2-1 2.8 0 .8-1 2-1 2.8 0 .6-.6 1.4-.6 2 0"/><path d="M2 21h20"/>
    </svg>
  );
}

export default HangC7KrongNoIcon;
