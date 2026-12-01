// Rừng tràm Trà Sư line icon (Văn Giáo · Tịnh Biên · An Giang), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type RungTramTraSuIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Rừng tràm Trà Sư". */
  title?: string;
};

/** Rừng tràm Trà Sư, Văn Giáo · Tịnh Biên · An Giang. Line icon on the 24 px grid. */
export function RungTramTraSuIcon({ size = 24, color, strokeWidth = 1.75, title = "Rừng tràm Trà Sư", ...props }: RungTramTraSuIconProps) {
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
      <path d="M2 6c2-2.4 4-2.4 6 0 2-2.4 4-2.4 6 0 2-2.4 4-2.4 6 0"/><path d="M5 5.4V17M11 5.4V17M17 5.4V17"/><path d="M2 17h20M3 20.5h18"/><path d="M7.6 11c.8-.8 1.6-.8 2 0 .6-.8 1.6-1 2.4-.4"/>
    </svg>
  );
}

export default RungTramTraSuIcon;
