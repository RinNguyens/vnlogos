// Thổ cẩm K'Ho line icon (Lang Biang · Lâm Đồng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThoCamKHoLangBiangIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Thổ cẩm K'Ho". */
  title?: string;
};

/** Thổ cẩm K'Ho, Lang Biang · Lâm Đồng. Line icon on the 24 px grid. */
export function ThoCamKHoLangBiangIcon({ size = 24, color, strokeWidth = 1.75, title = "Thổ cẩm K'Ho", ...props }: ThoCamKHoLangBiangIconProps) {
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
      <path d="M4 3h16"/><path d="M5.6 5h12.8v14H5.6Z"/><path d="M5.6 10h12.8v4H5.6Z"/><path d="M5.6 12l1.6-1.6L8.8 12l1.6-1.6L12 12l1.6-1.6L15.2 12l1.6-1.6 1.6 1.6"/><path d="M4 21h16"/>
    </svg>
  );
}

export default ThoCamKHoLangBiangIcon;
