// Cây quất Tết line icon (Tứ Liên, Hà Nội · Tết Đinh Mùi 2027), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CayQuatTetIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cây quất Tết". */
  title?: string;
};

/** Cây quất Tết, Tứ Liên, Hà Nội · Tết Đinh Mùi 2027. Line icon on the 24 px grid. */
export function CayQuatTetIcon({ size = 24, color, strokeWidth = 1.75, title = "Cây quất Tết", ...props }: CayQuatTetIconProps) {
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
      <path d="M9.6 11.8C6.6 11.8 4.4 10.4 4.6 8.2 3.8 6.8 4.4 5.2 6 4.8 6.6 3.2 8.2 2.4 9.8 3c1.4-1 3.4-1 4.6 0 1.6-.4 3.2.6 3.6 2 1.4.4 2.2 2 1.4 3.2.2 2.2-2 3.6-4.8 3.6"/><path d="M6.8 11.8h10.4M7.6 11.8l1 1.8c-.5 2-.4 4.2.2 6.4h6.4c.6-2.2.7-4.4.2-6.4l1-1.8"/><circle cx="5" cy="9.8" r="1.2"/><circle cx="18.8" cy="7.4" r="1.2"/><circle cx="9.8" cy="6.6" r="1.1"/><circle cx="14" cy="9.2" r="1.1"/><path d="M13.6 3.4c.4-1 1.4-1.4 2.6-1.2-.4 1.1-1.4 1.5-2.6 1.2Z"/>
    </svg>
  );
}

export default CayQuatTetIcon;
