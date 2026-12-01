// Cầu khỉ line icon (Vĩnh Trạch · Thoại Sơn · An Giang), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CauKhiVinhTrachIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cầu khỉ". */
  title?: string;
};

/** Cầu khỉ, Vĩnh Trạch · Thoại Sơn · An Giang. Line icon on the 24 px grid. */
export function CauKhiVinhTrachIcon({ size = 24, color, strokeWidth = 1.75, title = "Cầu khỉ", ...props }: CauKhiVinhTrachIconProps) {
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
      <path d="M2 12.4Q4.5 11.6 7 11.5q5 .9 10-.1 2.5.1 5 1"/><path d="M3.6 6.9Q4.6 6.5 5.6 6.5 12 10.2 18.4 6.5q1 0 2 .4"/><path d="M4.6 20.8 8.3 6.5M9.4 20.8 5.6 6.5M14.8 20.8 18.6 6.5M19.2 20.8 15.6 6.5"/><path d="M2.5 20.8c1.6-.9 3.2-.9 4.8 0s3.2.9 4.8 0 3.2-.9 4.8 0 3.2.9 4.8 0"/>
    </svg>
  );
}

export default CauKhiVinhTrachIcon;
