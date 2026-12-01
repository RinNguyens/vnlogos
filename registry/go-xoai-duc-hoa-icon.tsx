// Gò Xoài · Óc Eo Bình Tả line icon (Đức Hoà · Tây Ninh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type GoXoaiDucHoaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Gò Xoài · Óc Eo Bình Tả". */
  title?: string;
};

/** Gò Xoài · Óc Eo Bình Tả, Đức Hoà · Tây Ninh. Line icon on the 24 px grid. */
export function GoXoaiDucHoaIcon({ size = 24, color, strokeWidth = 1.75, title = "Gò Xoài · Óc Eo Bình Tả", ...props }: GoXoaiDucHoaIconProps) {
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
      <path d="M3 8.5 12 5l9 3.5-9 3.5Z"/><path d="M7 8.5l5-2 5 2-5 2Z"/><rect x="5" y="13" width="14" height="8" rx="1.5"/><path d="M7.5 15.5h6M7.5 18.5h8"/>
    </svg>
  );
}

export default GoXoaiDucHoaIcon;
