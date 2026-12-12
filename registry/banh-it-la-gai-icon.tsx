// Bánh ít lá gai line icon (Tam Quan · An Nhơn · Gia Lai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BanhItLaGaiIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Bánh ít lá gai". */
  title?: string;
};

/** Bánh ít lá gai, Tam Quan · An Nhơn · Gia Lai. Line icon on the 24 px grid. */
export function BanhItLaGaiIcon({ size = 24, color, strokeWidth = 1.75, title = "Bánh ít lá gai", ...props }: BanhItLaGaiIconProps) {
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
      <path d="M5 18.4L12 3.4l7 15Z"/><path d="M12 3.4l1.6 15"/><path d="M7.4 13.4c3 1 6.2 1 9.2 0"/><path d="M12 3.4l-1.4-1.4M12 3.4l1.6-1.2"/><path d="M2 18.8c0 2 4.4 3.2 10 3.2s10-1.2 10-3.2"/>
    </svg>
  );
}

export default BanhItLaGaiIcon;
