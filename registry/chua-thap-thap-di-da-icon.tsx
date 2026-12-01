// Chùa Thập Tháp line icon (An Nhơn · Gia Lai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ChuaThapThapDiDaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Chùa Thập Tháp". */
  title?: string;
};

/** Chùa Thập Tháp, An Nhơn · Gia Lai. Line icon on the 24 px grid. */
export function ChuaThapThapDiDaIcon({ size = 24, color, strokeWidth = 1.75, title = "Chùa Thập Tháp", ...props }: ChuaThapThapDiDaIconProps) {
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
      <path d="M5.4 9.2c1.8 0 3-1 3.6-2.4h6c.6 1.4 1.8 2.4 3.6 2.4Z"/><path d="M8.4 6.8c1 0 1.6-.8 2-1.8h3.2c.4 1 1 1.8 2 1.8"/><path d="M7.4 9.2V14h9.2V9.2"/><path d="M2.6 8v6M21.4 8v6"/><path d="M2 14h20"/><path d="M9.6 19.6c0-2 1.2-3 2.4-3.6 1.2.6 2.4 1.6 2.4 3.6Z"/><path d="M12 19.6V22M4 18h3M17 21h3"/>
    </svg>
  );
}

export default ChuaThapThapDiDaIcon;
