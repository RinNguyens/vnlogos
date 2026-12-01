// Núi cát Chôl Chnăm Thmây line icon (Trà Vinh · Vĩnh Long), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CholChnamThmayNuiCatTraVinhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Núi cát Chôl Chnăm Thmây". */
  title?: string;
};

/** Núi cát Chôl Chnăm Thmây, Trà Vinh · Vĩnh Long. Line icon on the 24 px grid. */
export function CholChnamThmayNuiCatTraVinhIcon({ size = 24, color, strokeWidth = 1.75, title = "Núi cát Chôl Chnăm Thmây", ...props }: CholChnamThmayNuiCatTraVinhIconProps) {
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
      <path d="M8 18l4-10 4 10"/><path d="M2 14l2.6-5 2.6 5M16.8 14l2.6-5 2.6 5"/><path d="M3 21l2.4-4.4 2.4 4.4M16.2 21l2.4-4.4 2.4 4.4"/><path d="M4 4h16"/>
    </svg>
  );
}

export default CholChnamThmayNuiCatTraVinhIcon;
