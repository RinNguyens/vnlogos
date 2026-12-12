// Đình Đình Bảng line icon (Đình Bảng, Từ Sơn · Bắc Ninh mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DinhDinhBangTuSonIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đình Đình Bảng". */
  title?: string;
};

/** Đình Đình Bảng, Đình Bảng, Từ Sơn · Bắc Ninh mới. Line icon on the 24 px grid. */
export function DinhDinhBangTuSonIcon({ size = 24, color, strokeWidth = 1.75, title = "Đình Đình Bảng", ...props }: DinhDinhBangTuSonIconProps) {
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
      <path d="M2 13.4c2.8 0 5.3-2.4 6.2-7.4h7.6c.9 5 3.4 7.4 6.2 7.4Z"/><path d="M8 6h8"/><path d="M4.4 13.4v5M9 13.4v5M15 13.4v5M19.6 13.4v5"/><path d="M3 16h18"/><path d="M8.4 21.4a3.6 1.8 0 0 1 7.2 0"/><path d="M2.4 18.4h19.2"/>
    </svg>
  );
}

export default DinhDinhBangTuSonIcon;
