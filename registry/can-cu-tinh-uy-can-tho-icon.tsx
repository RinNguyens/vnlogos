// Căn cứ Tỉnh uỷ Cần Thơ line icon (Hoả Lựu · Vị Thanh · Cần Thơ), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CanCuTinhUyCanThoIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Căn cứ Tỉnh uỷ Cần Thơ". */
  title?: string;
};

/** Căn cứ Tỉnh uỷ Cần Thơ, Hoả Lựu · Vị Thanh · Cần Thơ. Line icon on the 24 px grid. */
export function CanCuTinhUyCanThoIcon({ size = 24, color, strokeWidth = 1.75, title = "Căn cứ Tỉnh uỷ Cần Thơ", ...props }: CanCuTinhUyCanThoIconProps) {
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
      <path d="M2 12 5 8h7l3 4Z"/><path d="M3.6 12v6h9.8v-6"/><path d="M7 18v-3h2.6v3"/><path d="M16.4 20v-7a1.8 1.8 0 0 1 3.6 0v7"/><path d="M2 20.5h20"/><path d="M20 9c-.6-2-1.8-3.4-3-4"/>
    </svg>
  );
}

export default CanCuTinhUyCanThoIcon;
