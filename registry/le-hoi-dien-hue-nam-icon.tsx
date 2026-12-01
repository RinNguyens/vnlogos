// Lễ hội điện Huệ Nam line icon (Núi Ngọc Trản, Hương Trà cũ · Huế), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type LeHoiDienHueNamIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Lễ hội điện Huệ Nam". */
  title?: string;
};

/** Lễ hội điện Huệ Nam, Núi Ngọc Trản, Hương Trà cũ · Huế. Line icon on the 24 px grid. */
export function LeHoiDienHueNamIcon({ size = 24, color, strokeWidth = 1.75, title = "Lễ hội điện Huệ Nam", ...props }: LeHoiDienHueNamIconProps) {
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
      <path d="M2 21h20"/><path d="M4 15.4c3 2 13 2 16 0l-1.4 2.6c-3.4 1-9.8 1-13.2 0Z"/><path d="M9.6 15.4V12h4.8v3.4"/><path d="M8.6 12c1 0 1.8-.6 2-1.6h2.8c.2 1 1 1.6 2 1.6Z"/><path d="M5.6 15.4V9"/><path d="M3.6 9.4c.4-1.8 3.6-1.8 4 0Z"/><path d="M18.4 15.4V9"/><path d="M16.4 9.4c.4-1.8 3.6-1.8 4 0Z"/>
    </svg>
  );
}

export default LeHoiDienHueNamIcon;
