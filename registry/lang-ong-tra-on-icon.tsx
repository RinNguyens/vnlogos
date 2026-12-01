// Lăng Ông Trà Ôn line icon (Thiện Mỹ · Trà Ôn · Vĩnh Long), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type LangOngTraOnIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Lăng Ông Trà Ôn". */
  title?: string;
};

/** Lăng Ông Trà Ôn, Thiện Mỹ · Trà Ôn · Vĩnh Long. Line icon on the 24 px grid. */
export function LangOngTraOnIcon({ size = 24, color, strokeWidth = 1.75, title = "Lăng Ông Trà Ôn", ...props }: LangOngTraOnIconProps) {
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
      <path d="M4 12a4.6 4.6 0 0 1 9.2 0"/><path d="M14 12a3.4 3.4 0 0 1 6.8 0"/><path d="M3 12h18.6"/><path d="M5.6 15h12.8v5H5.6Z"/><path d="M3.4 14v7M20.6 14v7"/><path d="M9 17.6h6"/>
    </svg>
  );
}

export default LangOngTraOnIcon;
