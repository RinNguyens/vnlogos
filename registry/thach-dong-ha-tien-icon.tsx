// Thạch Động line icon (Hà Tiên · An Giang), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThachDongHaTienIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Thạch Động". */
  title?: string;
};

/** Thạch Động, Hà Tiên · An Giang. Line icon on the 24 px grid. */
export function ThachDongHaTienIcon({ size = 24, color, strokeWidth = 1.75, title = "Thạch Động", ...props }: ThachDongHaTienIconProps) {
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
      <path d="M3 20c.4-6 2.4-11 5-14 1.6-2 3.6-2.6 5.4-2.2 3.4.8 5.6 6 6.6 16.2"/><path d="M12.6 12.4c-.2-2.2.6-4 1.8-4 1.4 0 2 1.6 1.8 3.8-1 .6-2.6.8-3.6.2Z"/><path d="M16.4 9.6h5"/><path d="M2 20h20"/>
    </svg>
  );
}

export default ThachDongHaTienIcon;
