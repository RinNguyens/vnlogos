// Bánh phu thê line icon (Đình Bảng, Từ Sơn · Bắc Ninh mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BanhPhuTheDinhBangIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Bánh phu thê". */
  title?: string;
};

/** Bánh phu thê, Đình Bảng, Từ Sơn · Bắc Ninh mới. Line icon on the 24 px grid. */
export function BanhPhuTheDinhBangIcon({ size = 24, color, strokeWidth = 1.75, title = "Bánh phu thê", ...props }: BanhPhuTheDinhBangIconProps) {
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
      <rect x="2.6" y="6.6" width="8.4" height="8.4"/><path d="M6.8 6.6V15M2.6 10.8H11"/><path d="M13.4 15.6 15.6 8h6l-2.2 7.6Z"/><circle cx="17.5" cy="11.8" r="1.2"/><path d="M2 18.6c6-1.6 14-1.8 20-.6"/>
    </svg>
  );
}

export default BanhPhuTheDinhBangIcon;
