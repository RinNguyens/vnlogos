// Rùa biển Côn Đảo line icon (Côn Đảo · TP. Hồ Chí Minh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type RuaBienConDaoIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Rùa biển Côn Đảo". */
  title?: string;
};

/** Rùa biển Côn Đảo, Côn Đảo · TP. Hồ Chí Minh. Line icon on the 24 px grid. */
export function RuaBienConDaoIcon({ size = 24, color, strokeWidth = 1.75, title = "Rùa biển Côn Đảo", ...props }: RuaBienConDaoIconProps) {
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
      <ellipse cx="12" cy="13.5" rx="5" ry="6"/><ellipse cx="12" cy="6" rx="1.6" ry="1.9"/><path d="M7.5 10.5 4 8.5M16.5 10.5 20 8.5M8 17.5l-2.5 2.5M16 17.5l2.5 2.5"/><path d="M12 8.5v10"/>
    </svg>
  );
}

export default RuaBienConDaoIcon;
