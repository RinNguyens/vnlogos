// Mộ chum Sa Huỳnh line icon (Đức Phổ cũ · Quảng Ngãi), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type MoChumSaHuynhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Mộ chum Sa Huỳnh". */
  title?: string;
};

/** Mộ chum Sa Huỳnh, Đức Phổ cũ · Quảng Ngãi. Line icon on the 24 px grid. */
export function MoChumSaHuynhIcon({ size = 24, color, strokeWidth = 1.75, title = "Mộ chum Sa Huỳnh", ...props }: MoChumSaHuynhIconProps) {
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
      <path d="M8 18c-2-2-2.4-6-1-8.6.4-.6 1-1 1.6-1h6.8c.6 0 1.2.4 1.6 1 1.4 2.6 1 6.6-1 8.6"/><path d="M6.6 8.4c1-2.4 9.8-2.4 10.8 0"/><path d="M11 5.4h2"/><path d="M2 18h20"/><path d="M15 21h5"/>
    </svg>
  );
}

export default MoChumSaHuynhIcon;
