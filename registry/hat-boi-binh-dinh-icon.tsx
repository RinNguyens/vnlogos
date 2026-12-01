// Hát bội Bình Định line icon (Quy Nhơn · Gia Lai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HatBoiBinhDinhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hát bội Bình Định". */
  title?: string;
};

/** Hát bội Bình Định, Quy Nhơn · Gia Lai. Line icon on the 24 px grid. */
export function HatBoiBinhDinhIcon({ size = 24, color, strokeWidth = 1.75, title = "Hát bội Bình Định", ...props }: HatBoiBinhDinhIconProps) {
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
      <path d="M9.6 9.6C7.6 7.4 5.2 4.6 3.2 2M14.4 9.6c2-2.2 4.4-5 6.4-7.6"/><path d="M7.4 19v-6.4C7.4 10.4 9.4 9 12 9s4.6 1.4 4.6 3.6V19"/><path d="M6 19h12v2H6Z"/><path d="M7.4 15.4h9.2"/><path d="M7.4 13.6L3 12l.8 3M16.6 13.6L21 12l-.8 3"/>
    </svg>
  );
}

export default HatBoiBinhDinhIcon;
