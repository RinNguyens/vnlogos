// Lăng Bà Triệu · núi Tùng line icon (Triệu Lộc, Hậu Lộc · Thanh Hoá), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type LangBaTrieuNuiTungIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Lăng Bà Triệu · núi Tùng". */
  title?: string;
};

/** Lăng Bà Triệu · núi Tùng, Triệu Lộc, Hậu Lộc · Thanh Hoá. Line icon on the 24 px grid. */
export function LangBaTrieuNuiTungIcon({ size = 24, color, strokeWidth = 1.75, title = "Lăng Bà Triệu · núi Tùng", ...props }: LangBaTrieuNuiTungIconProps) {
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
      <path d="M2 20c2-5.4 5.6-8.8 10-8.8s8 3.4 10 8.8"/><path d="M6.4 20l1.8-1.8h1.4l1.4-1.8h1.4l1-1.8"/><path d="M10 9h4v2.2h-4Z"/><path d="M9 9l1.2-1.8h3.6L15 9"/><path d="M2 20h20"/>
    </svg>
  );
}

export default LangBaTrieuNuiTungIcon;
