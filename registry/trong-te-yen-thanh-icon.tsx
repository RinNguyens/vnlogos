// Trống tế Yên Thành line icon (Yên Thành · Nghệ An), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type TrongTeYenThanhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Trống tế Yên Thành". */
  title?: string;
};

/** Trống tế Yên Thành, Yên Thành · Nghệ An. Line icon on the 24 px grid. */
export function TrongTeYenThanhIcon({ size = 24, color, strokeWidth = 1.75, title = "Trống tế Yên Thành", ...props }: TrongTeYenThanhIconProps) {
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
      <path d="M6.4 8.4h8.8v8H6.4"/><path d="M6.4 8.4c-1.8 0-3 1.8-3 4s1.2 4 3 4 3-1.8 3-4-1.2-4-3-4Z"/><path d="M4.6 19.6v-3.2M15.4 19.6v-3.2M3 16.4h13.6"/><path d="M19 2.4v3"/><circle cx="19" cy="8" r="2.6"/><path d="M14.6 21.6l6.2-2.8"/>
    </svg>
  );
}

export default TrongTeYenThanhIcon;
