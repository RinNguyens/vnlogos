// Bãi cọc Bạch Đằng line icon (Yên Giang, Quảng Yên · Quảng Ninh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BaiCocBachDangQuangYenIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Bãi cọc Bạch Đằng". */
  title?: string;
};

/** Bãi cọc Bạch Đằng, Yên Giang, Quảng Yên · Quảng Ninh. Line icon on the 24 px grid. */
export function BaiCocBachDangQuangYenIcon({ size = 24, color, strokeWidth = 1.75, title = "Bãi cọc Bạch Đằng", ...props }: BaiCocBachDangQuangYenIconProps) {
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
      <path d="M2 8.6h20"/><path d="M2 11.6c1.4-.8 2.6-.8 4 0M16 11.6c1.4-.8 2.6-.8 4 0"/><path d="M4 20V7.4l1.2-1 1 1V20M9.2 21V5.6l1-.8 1.2.8V21M14 20V7l1.2-.8 1 .8v13M18.8 21V6l1-.8 1 1V21"/><path d="M2 21.6h20"/>
    </svg>
  );
}

export default BaiCocBachDangQuangYenIcon;
