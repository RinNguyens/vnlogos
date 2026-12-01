// Thành nhà Hồ line icon (Vĩnh Lộc · Thanh Hoá), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThanhNhaHoIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Thành nhà Hồ". */
  title?: string;
};

/** Thành nhà Hồ, Vĩnh Lộc · Thanh Hoá. Line icon on the 24 px grid. */
export function ThanhNhaHoIcon({ size = 24, color, strokeWidth = 1.75, title = "Thành nhà Hồ", ...props }: ThanhNhaHoIconProps) {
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
      <path d="M2.6 7.8c4-1 8-.4 12-1 2.4-.4 4.6 0 6.8.4V20H2.6Z"/><path d="M5 20v-3.6a2 2 0 0 1 4 0V20M10 20v-4.6a2 2 0 0 1 4 0V20M15 20v-3.6a2 2 0 0 1 4 0V20"/><path d="M2.6 11.4h18.8"/><path d="M1.6 20h20.8"/>
    </svg>
  );
}

export default ThanhNhaHoIcon;
