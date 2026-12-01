// Dinh thự họ Vương line icon (Sà Phìn · Đồng Văn · Tuyên Quang), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DinhHoVuongIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Dinh thự họ Vương". */
  title?: string;
};

/** Dinh thự họ Vương, Sà Phìn · Đồng Văn · Tuyên Quang. Line icon on the 24 px grid. */
export function DinhHoVuongIcon({ size = 24, color, strokeWidth = 1.75, title = "Dinh thự họ Vương", ...props }: DinhHoVuongIconProps) {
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
      <path d="M2 21h20"/><path d="M3.4 21V9.2h3V21M17.6 21V9.2h3V21"/><path d="M2.8 9.4 4.9 7l2.1 2.4M17 9.4 19.1 7l2.1 2.4"/><path d="M6.4 21v-6.6h11.2V21"/><path d="M5 14.4c1.6-.4 2.6-1.4 3.2-2.8h7.6c.6 1.4 1.6 2.4 3.2 2.8"/><path d="M10.4 21v-3.6h3.2V21"/>
    </svg>
  );
}

export default DinhHoVuongIcon;
