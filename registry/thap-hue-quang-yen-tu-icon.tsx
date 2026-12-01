// Tháp Huệ Quang line icon (Chùa Hoa Yên, Yên Tử · Quảng Ninh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThapHueQuangYenTuIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Tháp Huệ Quang". */
  title?: string;
};

/** Tháp Huệ Quang, Chùa Hoa Yên, Yên Tử · Quảng Ninh. Line icon on the 24 px grid. */
export function ThapHueQuangYenTuIcon({ size = 24, color, strokeWidth = 1.75, title = "Tháp Huệ Quang", ...props }: ThapHueQuangYenTuIconProps) {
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
      <path d="M8.4 21h9.2"/><path d="M9.6 21v-4.2h6.8V21M10.2 16.8v-3.4h5.6v3.4M10.8 13.4v-3h4.4v3M11.4 10.4V7.8h3.2v2.6"/><path d="M11.8 7.8 13 4.4l1.2 3.4"/><path d="M2 9.6c1.6-.4 2.8-1.6 4.6-1.8"/><path d="M2.6 9.4c-.4-1.6 1.6-2.4 2.8-1.4.6-1 2.4-.8 2.4.6"/>
    </svg>
  );
}

export default ThapHueQuangYenTuIcon;
