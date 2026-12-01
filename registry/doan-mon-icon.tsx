// Hoàng thành · Đoan Môn line icon (Ba Đình · Hà Nội), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DoanMonIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hoàng thành · Đoan Môn". */
  title?: string;
};

/** Hoàng thành · Đoan Môn, Ba Đình · Hà Nội. Line icon on the 24 px grid. */
export function DoanMonIcon({ size = 24, color, strokeWidth = 1.75, title = "Hoàng thành · Đoan Môn", ...props }: DoanMonIconProps) {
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
      <path d="M3 20v-7h18v7"/><path d="M10 20v-2.8a2 2 0 0 1 4 0V20"/><path d="M5.4 20v-1.6a1.2 1.2 0 0 1 2.4 0V20M16.2 20v-1.6a1.2 1.2 0 0 1 2.4 0V20"/><path d="M5.4 10.2c1.6 0 2.8-1 3.4-2.2h6.4c.6 1.2 1.8 2.2 3.4 2.2Z"/><path d="M8.2 10.2V13M15.8 10.2V13"/><path d="M8.6 5.8c1 0 1.8-.7 2.1-1.6h2.6c.3.9 1.1 1.6 2.1 1.6Z"/><path d="M10.2 5.8V8M13.8 5.8V8"/><path d="M2 20h20"/>
    </svg>
  );
}

export default DoanMonIcon;
