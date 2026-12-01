// Cà phê phin Sài Gòn line icon (TP. Hồ Chí Minh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CaPhePhinSaiGonIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cà phê phin Sài Gòn". */
  title?: string;
};

/** Cà phê phin Sài Gòn, TP. Hồ Chí Minh. Line icon on the 24 px grid. */
export function CaPhePhinSaiGonIcon({ size = 24, color, strokeWidth = 1.75, title = "Cà phê phin Sài Gòn", ...props }: CaPhePhinSaiGonIconProps) {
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
      <path d="M8.5 3h7"/><path d="M9 3l.6 4.5h4.8L15 3"/><path d="M6.5 8h11"/><path d="M7.5 8.5 8.5 21h7l1-12.5"/><path d="M8.7 17h6.6"/><path d="M12 10.5v1.5"/>
    </svg>
  );
}

export default CaPhePhinSaiGonIcon;
