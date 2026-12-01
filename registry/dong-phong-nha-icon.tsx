// Động Phong Nha line icon (Bố Trạch cũ, sông Son · Quảng Trị), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DongPhongNhaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Động Phong Nha". */
  title?: string;
};

/** Động Phong Nha, Bố Trạch cũ, sông Son · Quảng Trị. Line icon on the 24 px grid. */
export function DongPhongNhaIcon({ size = 24, color, strokeWidth = 1.75, title = "Động Phong Nha", ...props }: DongPhongNhaIconProps) {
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
      <path d="M2 15c1-6 5-10 10-10s9 4 10 10"/><path d="M2 15h20"/><path d="M5.6 10.4l.8 2.6.8-3"/><path d="M7 19.4h9l-1.4 1.6H8.4Z"/><path d="M11.4 19.4v-2.6"/><path d="M3 17.4h2M18 17.4h3"/>
    </svg>
  );
}

export default DongPhongNhaIcon;
