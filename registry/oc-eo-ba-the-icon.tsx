// Óc Eo – Ba Thê line icon (Óc Eo · Thoại Sơn · An Giang), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type OcEoBaTheIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Óc Eo – Ba Thê". */
  title?: string;
};

/** Óc Eo – Ba Thê, Óc Eo · Thoại Sơn · An Giang. Line icon on the 24 px grid. */
export function OcEoBaTheIcon({ size = 24, color, strokeWidth = 1.75, title = "Óc Eo – Ba Thê", ...props }: OcEoBaTheIconProps) {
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
      <path d="M1.5 11.5c3-3 5.4-5 8.6-5 3.2 0 6 2.2 8.6 4.4 1.2 1 2.4 1.4 3.8 1.4"/><path d="M3 20h18v-2.6H3Z"/><path d="M5.4 17.4v-2.6h13.2v2.6"/><path d="M8 14.8v-2.4h8v2.4"/><path d="M10.4 12.4v-1.8h3.2v1.8"/>
    </svg>
  );
}

export default OcEoBaTheIcon;
