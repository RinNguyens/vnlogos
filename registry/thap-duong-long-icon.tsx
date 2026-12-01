// Tháp Dương Long line icon (Tây Sơn · Gia Lai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThapDuongLongIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Tháp Dương Long". */
  title?: string;
};

/** Tháp Dương Long, Tây Sơn · Gia Lai. Line icon on the 24 px grid. */
export function ThapDuongLongIcon({ size = 24, color, strokeWidth = 1.75, title = "Tháp Dương Long", ...props }: ThapDuongLongIconProps) {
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
      <path d="M9.6 21V10h4.8v11"/><path d="M10.2 10V7.4h3.6V10M10.8 7.4V5.2h2.4v2.2M12 5.2V2"/><path d="M3 21v-7.4h3.8V21M3.6 13.6v-2.4h2.6v2.4M17.2 21v-7.4H21V21M17.8 13.6v-2.4h2.6v2.4"/><path d="M2 21h20"/>
    </svg>
  );
}

export default ThapDuongLongIcon;
