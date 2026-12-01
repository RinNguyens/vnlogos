// Bánh khẩu xén line icon (Mường Lay · Điện Biên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BanhKhauXenMuongLayIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Bánh khẩu xén". */
  title?: string;
};

/** Bánh khẩu xén, Mường Lay · Điện Biên. Line icon on the 24 px grid. */
export function BanhKhauXenMuongLayIcon({ size = 24, color, strokeWidth = 1.75, title = "Bánh khẩu xén", ...props }: BanhKhauXenMuongLayIconProps) {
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
      <ellipse cx="12" cy="13" rx="9.6" ry="7"/><path d="M8.6 10.4l1.6 1.2-1.6 1.2L7 11.6Z"/><path d="M13 9.6l1.6 1.2-1.6 1.2-1.6-1.2Z"/><path d="M11 14.4l1.6 1.2-1.6 1.2-1.6-1.2Z"/><circle cx="15.6" cy="15" r="1.2"/><path d="M2 21h20"/>
    </svg>
  );
}

export default BanhKhauXenMuongLayIcon;
