// Chùa Tam Chúc line icon (Kim Bảng · Ninh Bình mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type TamChucIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Chùa Tam Chúc". */
  title?: string;
};

/** Chùa Tam Chúc, Kim Bảng · Ninh Bình mới. Line icon on the 24 px grid. */
export function TamChucIcon({ size = 24, color, strokeWidth = 1.75, title = "Chùa Tam Chúc", ...props }: TamChucIconProps) {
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
      <path d="M3 14c.5-4 1.6-6.5 3-6.5S8.5 10 9 14"/><path d="M8 14c.6-5.5 2.2-9 4-9s3.4 3.5 4 9"/><path d="M15 14c.5-4 1.6-6 3-6s2.5 2.5 3 6"/><path d="M2 14h20"/><path d="M8.5 16.5c1 2 2.2 3 3.5 3s2.5-1 3.5-3"/><path d="M3.5 17.5h3M17.5 17.5h3"/>
    </svg>
  );
}

export default TamChucIcon;
