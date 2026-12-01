// Lễ hội Katê line icon (Phan Rang · Ninh Phước · Khánh Hoà), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type LeKateNinhThuanIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Lễ hội Katê". */
  title?: string;
};

/** Lễ hội Katê, Phan Rang · Ninh Phước · Khánh Hoà. Line icon on the 24 px grid. */
export function LeKateNinhThuanIcon({ size = 24, color, strokeWidth = 1.75, title = "Lễ hội Katê", ...props }: LeKateNinhThuanIconProps) {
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
      <path d="M4 9c0-1 1-2 2.6-2H15c1.6 0 2.6 1 2.6 2v6c0 1-1 2-2.6 2H6.6C5 17 4 16 4 15Z"/><ellipse cx="4.4" cy="12" rx="1.6" ry="5"/><path d="M7 7l3 10M10 7l3 10M13 7l3 10"/><path d="M18.4 21L22 4"/>
    </svg>
  );
}

export default LeKateNinhThuanIcon;
