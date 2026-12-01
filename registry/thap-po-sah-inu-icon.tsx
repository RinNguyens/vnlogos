// Tháp Pô Sah Inư line icon (Phan Thiết · Lâm Đồng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThapPoSahInuIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Tháp Pô Sah Inư". */
  title?: string;
};

/** Tháp Pô Sah Inư, Phan Thiết · Lâm Đồng. Line icon on the 24 px grid. */
export function ThapPoSahInuIcon({ size = 24, color, strokeWidth = 1.75, title = "Tháp Pô Sah Inư", ...props }: ThapPoSahInuIconProps) {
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
      <path d="M11 18V10h6v8"/><path d="M11.6 10V7.6h4.8V10M12.4 7.6V5.6h3.2v2M14 5.6V3"/><path d="M4 18v-5h4v5"/><path d="M4 13l1-1.4 1.2 1 .8-1 1 1.4"/><path d="M2 21c3-2.4 6-3 10-3s7 .6 10 3"/>
    </svg>
  );
}

export default ThapPoSahInuIcon;
