// Gành Đá Đĩa line icon (Tuy An · Đắk Lắk), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type GanhDaDiaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Gành Đá Đĩa". */
  title?: string;
};

/** Gành Đá Đĩa, Tuy An · Đắk Lắk. Line icon on the 24 px grid. */
export function GanhDaDiaIcon({ size = 24, color, strokeWidth = 1.75, title = "Gành Đá Đĩa", ...props }: GanhDaDiaIconProps) {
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
      <path d="M4 6.4l2.6-1.6 2.6 1.6v12l-2.6 1.6L4 18.4Z"/><path d="M9.2 6.4l2.8-1.6 2.8 1.6v12L12 20l-2.8-1.6"/><path d="M14.8 6.4l2.6-1.6L20 6.4v12l-2.6 1.6-2.6-1.6"/><path d="M4 10.4l2.6 1.4 2.6-1.4M4 14.4l2.6 1.4 2.6-1.4M14.8 10.4l2.6 1.4 2.6-1.4M14.8 14.4l2.6 1.4 2.6-1.4M9.2 12.4l2.8 1.4 2.8-1.4"/>
    </svg>
  );
}

export default GanhDaDiaIcon;
