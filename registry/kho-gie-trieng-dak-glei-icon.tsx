// Khố Gié Triêng line icon (Đăk Glei cũ · Quảng Ngãi), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type KhoGieTriengDakGleiIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Khố Gié Triêng". */
  title?: string;
};

/** Khố Gié Triêng, Đăk Glei cũ · Quảng Ngãi. Line icon on the 24 px grid. */
export function KhoGieTriengDakGleiIcon({ size = 24, color, strokeWidth = 1.75, title = "Khố Gié Triêng", ...props }: KhoGieTriengDakGleiIconProps) {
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
      <path d="M4 4h16"/><path d="M10 4v17h4V4"/><path d="M10 15h4M10 6.4h4"/><path d="M5 8c2 3 12 3 14 0"/>
    </svg>
  );
}

export default KhoGieTriengDakGleiIcon;
