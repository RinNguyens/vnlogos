// Tháp Bình Sơn line icon (Chùa Vĩnh Khánh, Tam Sơn, Sông Lô · Phú Thọ mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThapBinhSonTamSonIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Tháp Bình Sơn". */
  title?: string;
};

/** Tháp Bình Sơn, Chùa Vĩnh Khánh, Tam Sơn, Sông Lô · Phú Thọ mới. Line icon on the 24 px grid. */
export function ThapBinhSonTamSonIcon({ size = 24, color, strokeWidth = 1.75, title = "Tháp Bình Sơn", ...props }: ThapBinhSonTamSonIconProps) {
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
      <path d="M7.6 21h8.8"/><path d="M8.6 21v-3.4h6.8V21"/><path d="M9.2 17.6v-3h5.6v3"/><path d="M9.8 14.6v-3h4.4v3"/><path d="M10.2 11.6v-3h3.6v3"/><path d="M10.6 8.6v-3h2.8v3"/><path d="M11 5.6V3.4h2v2.2"/>
    </svg>
  );
}

export default ThapBinhSonTamSonIcon;
