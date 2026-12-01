// Nhà rông Kon Klor line icon (Thành phố Kon Tum cũ · Quảng Ngãi), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NhaRongKonKlorIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nhà rông Kon Klor". */
  title?: string;
};

/** Nhà rông Kon Klor, Thành phố Kon Tum cũ · Quảng Ngãi. Line icon on the 24 px grid. */
export function NhaRongKonKlorIcon({ size = 24, color, strokeWidth = 1.75, title = "Nhà rông Kon Klor", ...props }: NhaRongKonKlorIconProps) {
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
      <path d="M2 21h20"/><path d="M5 15c3-1.4 5-5 6-9L12 3l1 3c1 4 3 7.6 6 9Z"/><path d="M8 15v6M16 15v6"/><path d="M11 21v-3h2v3"/>
    </svg>
  );
}

export default NhaRongKonKlorIcon;
