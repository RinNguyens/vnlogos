// Chùa Cầu Hội An line icon (Phố cổ Hội An · Đà Nẵng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ChuaCauHoiAnIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Chùa Cầu Hội An". */
  title?: string;
};

/** Chùa Cầu Hội An, Phố cổ Hội An · Đà Nẵng. Line icon on the 24 px grid. */
export function ChuaCauHoiAnIcon({ size = 24, color, strokeWidth = 1.75, title = "Chùa Cầu Hội An", ...props }: ChuaCauHoiAnIconProps) {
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
      <path d="M2 21h20"/><path d="M3 16c4-1.4 14-1.4 18 0"/><path d="M4 16v-3.4M20 16v-3.4"/><path d="M2.6 12.6c4-2 14.8-2 18.8 0l-1-2.2c-4-1.4-12.8-1.4-16.8 0Z"/><path d="M9.4 9.4c.6-1 1.6-1.6 2.6-1.6s2 .6 2.6 1.6"/><path d="M6 16v3M18 16v3"/>
    </svg>
  );
}

export default ChuaCauHoiAnIcon;
