// Chè lam Phủ Quảng line icon (Vĩnh Lộc · Thanh Hoá), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CheLamPhuQuangIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Chè lam Phủ Quảng". */
  title?: string;
};

/** Chè lam Phủ Quảng, Vĩnh Lộc · Thanh Hoá. Line icon on the 24 px grid. */
export function CheLamPhuQuangIcon({ size = 24, color, strokeWidth = 1.75, title = "Chè lam Phủ Quảng", ...props }: CheLamPhuQuangIconProps) {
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
      <path d="M2 12.6c0-4.6 4.4-8 10-8s10 3.4 10 8-4.4 8-10 8-10-3.4-10-8Z"/><path d="M5.4 12.4l7.4-5.2 1.2 1.6-7.4 5.2ZM7.6 15.6l7.4-5.2 1.2 1.6-7.4 5.2ZM10 18.4l6.4-4.6 1.2 1.6-5.6 4"/>
    </svg>
  );
}

export default CheLamPhuQuangIcon;
