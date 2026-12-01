// Cá thác lác Hậu Giang line icon (Phụng Hiệp · Vị Thuỷ · Cần Thơ), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CaThacLacHauGiangIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cá thác lác Hậu Giang". */
  title?: string;
};

/** Cá thác lác Hậu Giang, Phụng Hiệp · Vị Thuỷ · Cần Thơ. Line icon on the 24 px grid. */
export function CaThacLacHauGiangIcon({ size = 24, color, strokeWidth = 1.75, title = "Cá thác lác Hậu Giang", ...props }: CaThacLacHauGiangIconProps) {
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
      <path d="M2 9c1.6-3 4-4 6-4 4 0 9 2 12.4 4l1.6-1.6v5.2L20.4 11c-3 1.6-8 3-12 3-3 0-5-1.6-6.4-5Z"/><path d="M6 13c4 1.6 9 1 14.4-2"/><circle cx="4.6" cy="8" r=".6"/><path d="M4 19c2 1.4 14 1.4 16 0"/><ellipse cx="10" cy="18" rx="2" ry="1"/><ellipse cx="14.6" cy="18" rx="2" ry="1"/>
    </svg>
  );
}

export default CaThacLacHauGiangIcon;
