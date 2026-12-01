// Hầm chỉ huy De Castries line icon (phường Điện Biên Phủ · Điện Biên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HamDeCastriesDienBienPhuIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hầm chỉ huy De Castries". */
  title?: string;
};

/** Hầm chỉ huy De Castries, phường Điện Biên Phủ · Điện Biên. Line icon on the 24 px grid. */
export function HamDeCastriesDienBienPhuIcon({ size = 24, color, strokeWidth = 1.75, title = "Hầm chỉ huy De Castries", ...props }: HamDeCastriesDienBienPhuIconProps) {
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
      <path d="M4.6 15.4C4.6 9.6 19.4 9.6 19.4 15.4Z"/><path d="M8.6 15.2c0-2.6.8-4 2-4.6M15.4 15.2c0-2.6-.8-4-2-4.6"/><path d="M3 18.4h18"/><path d="M5 15.4v3M19 15.4v3M12 15.4v3"/><path d="M2 21h20"/>
    </svg>
  );
}

export default HamDeCastriesDienBienPhuIcon;
