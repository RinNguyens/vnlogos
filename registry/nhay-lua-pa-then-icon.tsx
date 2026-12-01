// Lửa Pà Thẻn line icon (Lâm Bình · Quang Bình · Tuyên Quang), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NhayLuaPaThenIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Lửa Pà Thẻn". */
  title?: string;
};

/** Lửa Pà Thẻn, Lâm Bình · Quang Bình · Tuyên Quang. Line icon on the 24 px grid. */
export function NhayLuaPaThenIcon({ size = 24, color, strokeWidth = 1.75, title = "Lửa Pà Thẻn", ...props }: NhayLuaPaThenIconProps) {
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
      <path d="M8 15.4c-1.6-3 .6-5 .4-7.8 2 1.4 2.8 3.6 2.4 5.6 1.2-1.8 1.4-4.4.8-7 3.2 2 4.6 5.8 3.8 9.2"/><path d="M3.4 18.6c2-2.2 4.6-3 8.6-3s6.6.8 8.6 3Z"/><path d="M2 21.4h20"/><path d="M5 21.4l1.4-1.4 1.4 1.4M10.6 21.4 12 20l1.4 1.4M16.2 21.4l1.4-1.4 1.4 1.4"/>
    </svg>
  );
}

export default NhayLuaPaThenIcon;
