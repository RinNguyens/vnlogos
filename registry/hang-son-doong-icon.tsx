// Hang Sơn Đoòng line icon (Bố Trạch cũ · Quảng Trị), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HangSonDoongIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hang Sơn Đoòng". */
  title?: string;
};

/** Hang Sơn Đoòng, Bố Trạch cũ · Quảng Trị. Line icon on the 24 px grid. */
export function HangSonDoongIcon({ size = 24, color, strokeWidth = 1.75, title = "Hang Sơn Đoòng", ...props }: HangSonDoongIconProps) {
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
      <path d="M6 21c.4-6 1.6-12 4-18M18 21c-.4-6-1.6-12-4-18"/><path d="M10 3h4"/><path d="M9.4 7.4L7 21M14.6 7.4L17 21"/><path d="M8.6 21c0-2.4 1.4-4 3.4-4s3.4 1.6 3.4 4"/>
    </svg>
  );
}

export default HangSonDoongIcon;
