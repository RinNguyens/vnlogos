// Cổng Đền Hùng line icon (Núi Nghĩa Lĩnh, Việt Trì · Phú Thọ mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CongDenHungNghiaLinhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cổng Đền Hùng". */
  title?: string;
};

/** Cổng Đền Hùng, Núi Nghĩa Lĩnh, Việt Trì · Phú Thọ mới. Line icon on the 24 px grid. */
export function CongDenHungNghiaLinhIcon({ size = 24, color, strokeWidth = 1.75, title = "Cổng Đền Hùng", ...props }: CongDenHungNghiaLinhIconProps) {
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
      <path d="M7 7.4c1.2 0 2-.9 2.4-2.2h5.2c.4 1.3 1.2 2.2 2.4 2.2Z"/><path d="M9 7.4V10M15 7.4V10"/><path d="M3.6 12.6c1.8 0 3.2-1.1 3.8-2.6h9.2c.6 1.5 2 2.6 3.8 2.6Z"/><path d="M5.8 12.6V20M18.2 12.6V20"/><path d="M10 20v-3.2a2 2 0 0 1 4 0V20"/><path d="M3 20h18"/>
    </svg>
  );
}

export default CongDenHungNghiaLinhIcon;
