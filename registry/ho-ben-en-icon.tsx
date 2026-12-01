// Hồ Bến En line icon (Như Thanh · Thanh Hoá), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HoBenEnIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hồ Bến En". */
  title?: string;
};

/** Hồ Bến En, Như Thanh · Thanh Hoá. Line icon on the 24 px grid. */
export function HoBenEnIcon({ size = 24, color, strokeWidth = 1.75, title = "Hồ Bến En", ...props }: HoBenEnIconProps) {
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
      <path d="M2.6 15c.8-3.2 5-3.2 6 0M9 15c.6-2.4 3.6-2.4 4.4 0M13.6 15c1-4 6.4-4 7.8 0"/><path d="M2 15h20"/><path d="M4.4 18.4h4M15 18.4h4.6"/><path d="M9 21h5.4l-.8 1H9.8Z"/><path d="M5.6 5.6q1-1 2 0q1-1 2 0M12 4q.8-.8 1.6 0q.8-.8 1.6 0"/>
    </svg>
  );
}

export default HoBenEnIcon;
