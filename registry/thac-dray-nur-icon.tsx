// Thác Dray Nur line icon (Krông Ana · Đắk Lắk), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThacDrayNurIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Thác Dray Nur". */
  title?: string;
};

/** Thác Dray Nur, Krông Ana · Đắk Lắk. Line icon on the 24 px grid. */
export function ThacDrayNurIcon({ size = 24, color, strokeWidth = 1.75, title = "Thác Dray Nur", ...props }: ThacDrayNurIconProps) {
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
      <path d="M2 7c6-1.6 14-1.6 20 0"/><path d="M4.4 7.4v7M8 7v6.6M16 7v6.6M19.6 7.4v7"/><path d="M10.4 6.8c.6 2.4.6 5 0 7.6h3.2c-.6-2.6-.6-5.2 0-7.6"/><path d="M2 16.4c1.4-1.4 2.6-1.4 4 0 1.4-1.4 2.6-1.4 4 0 1.4-1.4 2.6-1.4 4 0 1.4-1.4 2.6-1.4 4 0 1.4-1.4 2.6-1.4 4 0"/><path d="M3 20h18"/>
    </svg>
  );
}

export default ThacDrayNurIcon;
