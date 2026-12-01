// Múa sư tử mèo line icon (Lạng Sơn), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type MuaSuTuMeoIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Múa sư tử mèo". */
  title?: string;
};

/** Múa sư tử mèo, Lạng Sơn. Line icon on the 24 px grid. */
export function MuaSuTuMeoIcon({ size = 24, color, strokeWidth = 1.75, title = "Múa sư tử mèo", ...props }: MuaSuTuMeoIconProps) {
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
      <circle cx="11" cy="12.4" r="7"/><path d="M5.6 7.6 4.4 3.6l3.6 1.8M16.4 7.6l1.2-4-3.6 1.8"/><circle cx="8.6" cy="11.4" r="1.2"/><circle cx="13.4" cy="11.4" r="1.2"/><path d="M8.4 15.2c1.6 1.2 3.6 1.2 5.2 0"/><path d="M17.6 14c2 .6 3.4 2.4 4 5"/>
    </svg>
  );
}

export default MuaSuTuMeoIcon;
