// Cù Lao Chàm line icon (Hội An cũ · Đà Nẵng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CuLaoChamIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cù Lao Chàm". */
  title?: string;
};

/** Cù Lao Chàm, Hội An cũ · Đà Nẵng. Line icon on the 24 px grid. */
export function CuLaoChamIcon({ size = 24, color, strokeWidth = 1.75, title = "Cù Lao Chàm", ...props }: CuLaoChamIconProps) {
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
      <path d="M2 11h20"/><path d="M4 11c1-4 4-6 7-6s5.4 2 6.4 6"/><path d="M18 11c.4-1.4 1.6-2 3-1.6"/><path d="M7 21c0-3-1-4.4-2.4-5.6M7 18.4c1-1.4 2-2 3-2"/><path d="M13 17c1.6-1.4 3.6-1.4 5 0-1.4 1.4-3.4 1.4-5 0Z"/>
    </svg>
  );
}

export default CuLaoChamIcon;
