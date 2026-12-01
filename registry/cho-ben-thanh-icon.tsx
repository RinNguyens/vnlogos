// Chợ Bến Thành line icon (Quận 1 cũ · TP. Hồ Chí Minh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ChoBenThanhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Chợ Bến Thành". */
  title?: string;
};

/** Chợ Bến Thành, Quận 1 cũ · TP. Hồ Chí Minh. Line icon on the 24 px grid. */
export function ChoBenThanhIcon({ size = 24, color, strokeWidth = 1.75, title = "Chợ Bến Thành", ...props }: ChoBenThanhIconProps) {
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
      <path d="M9.5 21V7.5h5V21"/><path d="M8.5 7.5 10 5h4l1.5 2.5"/><circle cx="12" cy="10.5" r="1.6"/><path d="M3 21v-7h6.5M14.5 14H21v7"/><path d="M2 14l2-2.2h5.5M22 14l-2-2.2h-5.5"/><path d="M2 21h20"/>
    </svg>
  );
}

export default ChoBenThanhIcon;
