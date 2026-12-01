// Dinh thự họ Hoàng line icon (Bắc Hà · Lào Cai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DinhHoangATuongIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Dinh thự họ Hoàng". */
  title?: string;
};

/** Dinh thự họ Hoàng, Bắc Hà · Lào Cai. Line icon on the 24 px grid. */
export function DinhHoangATuongIcon({ size = 24, color, strokeWidth = 1.75, title = "Dinh thự họ Hoàng", ...props }: DinhHoangATuongIconProps) {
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
      <path d="M2.6 8.6 5.2 5.4h13.6l2.6 3.2Z"/><path d="M4.4 8.6v12h15.2v-12"/><path d="M4.4 14h15.2"/><path d="M7 12.2v-.8a1 1 0 0 1 2 0v.8M11 12.2v-.8a1 1 0 0 1 2 0v.8M15 12.2v-.8a1 1 0 0 1 2 0v.8"/><path d="M10.6 20.6v-2.8a1.4 1.4 0 0 1 2.8 0v2.8"/><path d="M2 20.6h20"/>
    </svg>
  );
}

export default DinhHoangATuongIcon;
