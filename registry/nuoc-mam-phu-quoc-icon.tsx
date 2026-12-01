// Nước mắm Phú Quốc line icon (Phú Quốc · An Giang), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NuocMamPhuQuocIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nước mắm Phú Quốc". */
  title?: string;
};

/** Nước mắm Phú Quốc, Phú Quốc · An Giang. Line icon on the 24 px grid. */
export function NuocMamPhuQuocIcon({ size = 24, color, strokeWidth = 1.75, title = "Nước mắm Phú Quốc", ...props }: NuocMamPhuQuocIconProps) {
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
      <ellipse cx="10" cy="4.6" rx="6.4" ry="1.6"/><path d="M3.6 4.6 4.8 19h10.4l1.2-14.4"/><path d="M4 8.6c3 1 9 1 12 0M4.3 12.4c3 1 8.4 1 11.4 0M4.6 16.2c3 1 8 1 11 0"/><path d="M16 17.4h2.4"/><path d="M18.6 19.6c-.4.8 0 1.4.4 1.4s.8-.6.4-1.4l-.4-.8Z"/>
    </svg>
  );
}

export default NuocMamPhuQuocIcon;
