// Áo xu bạc Si La line icon (Can Hồ cũ · Mường Tè cũ · Lai Châu), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type SiLaCanHoIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Áo xu bạc Si La". */
  title?: string;
};

/** Áo xu bạc Si La, Can Hồ cũ · Mường Tè cũ · Lai Châu. Line icon on the 24 px grid. */
export function SiLaCanHoIcon({ size = 24, color, strokeWidth = 1.75, title = "Áo xu bạc Si La", ...props }: SiLaCanHoIconProps) {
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
      <path d="M12 3.6 8.6 4.2 4.2 6.4 3 11l2.8.8 1-2.6V20.4h10.4V9.2l1 2.6L21 11l-1.2-4.6-4.4-2.2Z"/><circle cx="9.6" cy="11.4" r=".9"/><circle cx="12" cy="10.4" r=".9"/><circle cx="14.4" cy="11.4" r=".9"/><circle cx="12" cy="13.2" r=".9"/>
    </svg>
  );
}

export default SiLaCanHoIcon;
