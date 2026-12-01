// Bài chòi Hội An line icon (Phố cổ Hội An · Đà Nẵng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BaiChoiHoiAnIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Bài chòi Hội An". */
  title?: string;
};

/** Bài chòi Hội An, Phố cổ Hội An · Đà Nẵng. Line icon on the 24 px grid. */
export function BaiChoiHoiAnIcon({ size = 24, color, strokeWidth = 1.75, title = "Bài chòi Hội An", ...props }: BaiChoiHoiAnIconProps) {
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
      <path d="M2 21h20"/><path d="M4 10l5-5 5 5Z"/><path d="M5.6 10v11M12.4 10v11"/><path d="M5.6 14h6.8"/><path d="M19 21V5"/><path d="M17.6 2.6h2.8v4h-2.8Z"/><path d="M9 5V2l3 .8-3 1"/>
    </svg>
  );
}

export default BaiChoiHoiAnIcon;
