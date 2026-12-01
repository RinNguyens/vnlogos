// Bánh chưng, bánh giầy line icon (Đền Hùng, Việt Trì · Phú Thọ mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BanhChungBanhGiayDenHungIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Bánh chưng, bánh giầy". */
  title?: string;
};

/** Bánh chưng, bánh giầy, Đền Hùng, Việt Trì · Phú Thọ mới. Line icon on the 24 px grid. */
export function BanhChungBanhGiayDenHungIcon({ size = 24, color, strokeWidth = 1.75, title = "Bánh chưng, bánh giầy", ...props }: BanhChungBanhGiayDenHungIconProps) {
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
      <path d="M3 8.6h9v9.6H3Z"/><path d="M7.5 8.6v9.6M3 13.4h9"/><ellipse cx="17.4" cy="14" rx="3.8" ry="1.6"/><path d="M13.6 14v1.6c0 .9 1.7 1.6 3.8 1.6s3.8-.7 3.8-1.6V14"/><path d="M2 20.4h20"/>
    </svg>
  );
}

export default BanhChungBanhGiayDenHungIcon;
