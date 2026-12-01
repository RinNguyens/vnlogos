// Căn cứ Tà Thiết line icon (Lộc Ninh · Đồng Nai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CanCuTaThietIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Căn cứ Tà Thiết". */
  title?: string;
};

/** Căn cứ Tà Thiết, Lộc Ninh · Đồng Nai. Line icon on the 24 px grid. */
export function CanCuTaThietIcon({ size = 24, color, strokeWidth = 1.75, title = "Căn cứ Tà Thiết", ...props }: CanCuTaThietIconProps) {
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
      <path d="M2 6.5c2-2 4 0 6-1.5 2 1.5 4-.5 6 1 2-1 4 .5 6-.5"/><path d="M4 6v14M20 6v14"/><path d="M7 17l2.5-3h5L17 17"/><path d="M6 20c1-2 2-3 3-3h6c1 0 2 1 3 3"/><path d="M2 20.5h20"/>
    </svg>
  );
}

export default CanCuTaThietIcon;
