// Thành cổ Diên Khánh line icon (Diên Khánh · Khánh Hoà), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThanhCoDienKhanhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Thành cổ Diên Khánh". */
  title?: string;
};

/** Thành cổ Diên Khánh, Diên Khánh · Khánh Hoà. Line icon on the 24 px grid. */
export function ThanhCoDienKhanhIcon({ size = 24, color, strokeWidth = 1.75, title = "Thành cổ Diên Khánh", ...props }: ThanhCoDienKhanhIconProps) {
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
      <path d="M2 20V11h5v9M17 20V11h5v9"/><path d="M2 11V9.4h1.4V11M5.6 11V9.4H7V11M17 11V9.4h1.4V11M20.6 11V9.4H22V11"/><path d="M7 20V7.4h10V20"/><path d="M7 7.4V5.6h2v1.8M11 7.4V5.6h2v1.8M15 7.4V5.6h2v1.8"/><path d="M10 20v-4a2 2 0 0 1 4 0v4"/><path d="M2 22h20"/>
    </svg>
  );
}

export default ThanhCoDienKhanhIcon;
