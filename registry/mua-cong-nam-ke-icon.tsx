// Múa của người Cống line icon (Nậm Kè · Mường Nhé cũ · Điện Biên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type MuaCongNamKeIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Múa của người Cống". */
  title?: string;
};

/** Múa của người Cống, Nậm Kè · Mường Nhé cũ · Điện Biên. Line icon on the 24 px grid. */
export function MuaCongNamKeIcon({ size = 24, color, strokeWidth = 1.75, title = "Múa của người Cống", ...props }: MuaCongNamKeIconProps) {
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
      <path d="M6 13h11l-1.4 7.4H7.4Z"/><path d="M6.4 3.6 15 13M17 3.6 8.4 13"/><path d="M19.5 21v-6"/><path d="M19.5 15c-1.8-0.4-2.6-2-2-3.4 0.6 0.6 1.2 0.8 1.4 0.2 0.2-0.8 1.2-1 1.6 0 0.4-0.6 1.2-0.4 1.2 0.4 0.2 1.6-0.6 2.6-2.2 2.8Z"/><path d="M2 21h20"/>
    </svg>
  );
}

export default MuaCongNamKeIcon;
