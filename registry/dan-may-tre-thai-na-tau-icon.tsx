// Đan mây tre Thái line icon (Nà Tấu · Điện Biên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DanMayTreThaiNaTauIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đan mây tre Thái". */
  title?: string;
};

/** Đan mây tre Thái, Nà Tấu · Điện Biên. Line icon on the 24 px grid. */
export function DanMayTreThaiNaTauIcon({ size = 24, color, strokeWidth = 1.75, title = "Đan mây tre Thái", ...props }: DanMayTreThaiNaTauIconProps) {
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
      <path d="M8.6 9c-1.6.4-2 2.4-1 3.4-1 1.4-1 4.4 0 6 .8 1.2 4.6 1.2 5.4 0 1-1.6 1-4.6 0-6 1-1 .6-3-1-3.4Z"/><path d="M8.4 9C8.6 6 10 4.2 10.6 3.4 11.4 4.2 12.6 6 12.8 9"/><path d="M15.6 17.4c0-1 6.4-1 6.4 0s-6.4 1-6.4 0Z"/><path d="M2 21h20"/>
    </svg>
  );
}

export default DanMayTreThaiNaTauIcon;
