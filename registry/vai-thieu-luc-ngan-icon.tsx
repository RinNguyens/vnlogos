// Vải thiều Lục Ngạn line icon (Lục Ngạn · Bắc Ninh mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type VaiThieuLucNganIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Vải thiều Lục Ngạn". */
  title?: string;
};

/** Vải thiều Lục Ngạn, Lục Ngạn · Bắc Ninh mới. Line icon on the 24 px grid. */
export function VaiThieuLucNganIcon({ size = 24, color, strokeWidth = 1.75, title = "Vải thiều Lục Ngạn", ...props }: VaiThieuLucNganIconProps) {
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
      <path d="M10 2.6c-.4 2.2-1.2 4-2.4 5.4M9 5.4c1.6.6 2.8 1.6 3.2 3"/><path d="M10.4 3.2c1.6-1.4 4.4-1.6 6-.6-1.6 1.4-4.2 1.6-6 .6Z"/><circle cx="7.6" cy="11.2" r="2.6"/><circle cx="13" cy="10.4" r="2.6"/><circle cx="10.2" cy="15.6" r="2.6"/><circle cx="17.6" cy="18" r="3.4"/><path d="M15.4 15.4c1.4.6 2.6.6 4.4 0"/>
    </svg>
  );
}

export default VaiThieuLucNganIcon;
