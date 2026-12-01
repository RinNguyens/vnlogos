// Trống Bình An line icon (Tân Trụ · Tây Ninh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type TrongBinhAnTanTruIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Trống Bình An". */
  title?: string;
};

/** Trống Bình An, Tân Trụ · Tây Ninh. Line icon on the 24 px grid. */
export function TrongBinhAnTanTruIcon({ size = 24, color, strokeWidth = 1.75, title = "Trống Bình An", ...props }: TrongBinhAnTanTruIconProps) {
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
      <ellipse cx="12" cy="7" rx="7" ry="2"/><path d="M5 7c-.4 3-.4 6 0 9h14c.4-3 .4-6 0-9"/><path d="M5 11.5h14"/><path d="M6.5 16 5 21M17.5 16 19 21"/><path d="M17 3.5l4-2"/>
    </svg>
  );
}

export default TrongBinhAnTanTruIcon;
