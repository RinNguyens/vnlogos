// Chiêu Anh Các line icon (Hà Tiên · An Giang), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ChieuAnhCacHaTienIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Chiêu Anh Các". */
  title?: string;
};

/** Chiêu Anh Các, Hà Tiên · An Giang. Line icon on the 24 px grid. */
export function ChieuAnhCacHaTienIcon({ size = 24, color, strokeWidth = 1.75, title = "Chiêu Anh Các", ...props }: ChieuAnhCacHaTienIconProps) {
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
      <circle cx="17" cy="5" r="2"/><path d="M3 11h18"/><path d="M5 13.4h12v6.6H5Z"/><path d="M3.6 12.6v8.2M18.4 12.6v8.2"/><path d="M8 15.6v2.6M11 15.6v2.6M14 15.6v2.6"/>
    </svg>
  );
}

export default ChieuAnhCacHaTienIcon;
