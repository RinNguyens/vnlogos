// Cây nêu ngày Tết line icon (Sân nhà · Tết Đinh Mùi 2027), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CayNeuTetIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cây nêu ngày Tết". */
  title?: string;
};

/** Cây nêu ngày Tết, Sân nhà · Tết Đinh Mùi 2027. Line icon on the 24 px grid. */
export function CayNeuTetIcon({ size = 24, color, strokeWidth = 1.75, title = "Cây nêu ngày Tết", ...props }: CayNeuTetIconProps) {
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
      <path d="M2 20h20"/><path d="M5 20 15.6 4.4"/><path d="M7.2 17.6l1.4 1M10.2 13.2l1.4 1M13.2 8.8l1.4 1"/><path d="M15.6 4.4c1.8-.8 3.8-.4 5 1.2-1.8.6-3.6.2-5-1.2Zm0 0c.2 1.8 1.2 3.2 2.8 3.8.2-1.8-1-3.2-2.8-3.8Z"/><path d="M14.6 11h6v6h-6Z"/><path d="M17.6 9v2"/><path d="M11.4 13v1.4M11.4 16.6V18"/>
    </svg>
  );
}

export default CayNeuTetIcon;
