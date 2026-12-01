// Đàn T'rưng line icon (Gia Lai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DanTrungGiaLaiIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đàn T'rưng". */
  title?: string;
};

/** Đàn T'rưng, Gia Lai. Line icon on the 24 px grid. */
export function DanTrungGiaLaiIcon({ size = 24, color, strokeWidth = 1.75, title = "Đàn T'rưng", ...props }: DanTrungGiaLaiIconProps) {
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
      <path d="M3 4l17 11"/><path d="M2 8.6l17 11"/><path d="M5.6 2.2l-3 5.4M9.2 4.8l-2.6 4.6M12.8 7.2l-2.2 4M16.2 9.6l-1.8 3.2M19.4 12l-1.4 2.6"/>
    </svg>
  );
}

export default DanTrungGiaLaiIcon;
