// Nhà cổ Bình Thuỷ line icon (Bình Thuỷ · Cần Thơ), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NhaCoBinhThuyIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nhà cổ Bình Thuỷ". */
  title?: string;
};

/** Nhà cổ Bình Thuỷ, Bình Thuỷ · Cần Thơ. Line icon on the 24 px grid. */
export function NhaCoBinhThuyIcon({ size = 24, color, strokeWidth = 1.75, title = "Nhà cổ Bình Thuỷ", ...props }: NhaCoBinhThuyIconProps) {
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
      <path d="M2 9 4.4 5.6h15.2L22 9Z"/><path d="M3.4 9v11h17.2V9"/><path d="M5.6 20v-4.4a1.6 1.6 0 0 1 3.2 0V20M10.4 20v-4.4a1.6 1.6 0 0 1 3.2 0V20M15.2 20v-4.4a1.6 1.6 0 0 1 3.2 0V20"/><path d="M2 21.5h20"/>
    </svg>
  );
}

export default NhaCoBinhThuyIcon;
