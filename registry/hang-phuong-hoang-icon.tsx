// Hang Phượng Hoàng · suối Mỏ Gà line icon (Phú Thượng · Võ Nhai · Thái Nguyên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HangPhuongHoangIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hang Phượng Hoàng · suối Mỏ Gà". */
  title?: string;
};

/** Hang Phượng Hoàng · suối Mỏ Gà, Phú Thượng · Võ Nhai · Thái Nguyên. Line icon on the 24 px grid. */
export function HangPhuongHoangIcon({ size = 24, color, strokeWidth = 1.75, title = "Hang Phượng Hoàng · suối Mỏ Gà", ...props }: HangPhuongHoangIconProps) {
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
      <path d="M2 14V7.4l3-2.6 3 1.4 4-3 3 2 3-1.6 4 3V14"/><path d="M6.4 14V9.6c0-2.6 1.4-4.2 3.2-4.2S12.4 7.4 12.4 10v4"/><path d="M2 14h20"/><path d="M8.4 14c1 1.6-.4 3 .6 4.6s-.4 2.6.2 3.4M11 14c1 1.6-.2 3 .8 4.6s-.2 2.6.4 3.4"/><path d="M16 18h3.4"/>
    </svg>
  );
}

export default HangPhuongHoangIcon;
