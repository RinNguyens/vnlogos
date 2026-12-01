// Rừng Sác Cần Giờ line icon (Cần Giờ · TP. Hồ Chí Minh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type RungSacCanGioIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Rừng Sác Cần Giờ". */
  title?: string;
};

/** Rừng Sác Cần Giờ, Cần Giờ · TP. Hồ Chí Minh. Line icon on the 24 px grid. */
export function RungSacCanGioIcon({ size = 24, color, strokeWidth = 1.75, title = "Rừng Sác Cần Giờ", ...props }: RungSacCanGioIconProps) {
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
      <path d="M4 12.5c-2 0-2.5-3.5 0-4C4.5 6 8 5 10 6.5c2-2 6-1.5 7 .5 2.5-.5 4.5 2 3 5.5Z"/><path d="M7.5 12.5v2M7.5 14.5 5.5 18M7.5 14.5l2 3.5M15.5 12.5v2M15.5 14.5 13.5 18M15.5 14.5l2 3.5"/><path d="M3 21h18"/>
    </svg>
  );
}

export default RungSacCanGioIcon;
