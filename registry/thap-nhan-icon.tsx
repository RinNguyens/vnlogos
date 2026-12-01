// Tháp Nhạn line icon (Tuy Hoà · Đắk Lắk), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThapNhanIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Tháp Nhạn". */
  title?: string;
};

/** Tháp Nhạn, Tuy Hoà · Đắk Lắk. Line icon on the 24 px grid. */
export function ThapNhanIcon({ size = 24, color, strokeWidth = 1.75, title = "Tháp Nhạn", ...props }: ThapNhanIconProps) {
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
      <path d="M9.4 15V8h5.2v7"/><path d="M10 8V5.8h4V8M10.8 5.8V4h2.4v1.8M12 4V2"/><path d="M2 18c2.4-2.6 6-3.4 10-3.4s7.6.8 10 3.4"/><path d="M2 21h20"/>
    </svg>
  );
}

export default ThapNhanIcon;
