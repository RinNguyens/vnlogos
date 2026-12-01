// Tháp Pô Klong Garai line icon (Phan Rang · Khánh Hoà), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThapPoKlongGaraiIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Tháp Pô Klong Garai". */
  title?: string;
};

/** Tháp Pô Klong Garai, Phan Rang · Khánh Hoà. Line icon on the 24 px grid. */
export function ThapPoKlongGaraiIcon({ size = 24, color, strokeWidth = 1.75, title = "Tháp Pô Klong Garai", ...props }: ThapPoKlongGaraiIconProps) {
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
      <path d="M4 21V11h6v10"/><path d="M3.4 11h7.2M5 11V8.4h4V11M6 8.4V6h2v2.4M7 6V3.6"/><path d="M13.4 21v-6.6h6.4V21"/><path d="M12.8 14.4c0-2.4 1-3.6 1.8-4.4.8 1 2.2 1 3 0 .8.8 1.8 2 1.8 4.4"/><path d="M2 21h20"/>
    </svg>
  );
}

export default ThapPoKlongGaraiIcon;
