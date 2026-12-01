// Bánh cống line icon (Cái Răng · Ninh Kiều · Cần Thơ), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BanhCongCanThoIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Bánh cống". */
  title?: string;
};

/** Bánh cống, Cái Răng · Ninh Kiều · Cần Thơ. Line icon on the 24 px grid. */
export function BanhCongCanThoIcon({ size = 24, color, strokeWidth = 1.75, title = "Bánh cống", ...props }: BanhCongCanThoIconProps) {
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
      <path d="M3 20v-6c0-1.4 6-1.4 6 0v6Z"/><path d="M4.4 13.4c.6-1.4 2.6-1.6 3.4-.2"/><path d="M11 20v-5c0-1.2 5-1.2 5 0v5Z"/><path d="M16 15.4 22 10"/><path d="M2 21.5h20"/>
    </svg>
  );
}

export default BanhCongCanThoIcon;
