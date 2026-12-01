// Nguyễn Đình Chiểu · Ba Tri line icon (An Đức · Ba Tri · Vĩnh Long), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type MoNguyenDinhChieuBaTriIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nguyễn Đình Chiểu · Ba Tri". */
  title?: string;
};

/** Nguyễn Đình Chiểu · Ba Tri, An Đức · Ba Tri · Vĩnh Long. Line icon on the 24 px grid. */
export function MoNguyenDinhChieuBaTriIcon({ size = 24, color, strokeWidth = 1.75, title = "Nguyễn Đình Chiểu · Ba Tri", ...props }: MoNguyenDinhChieuBaTriIconProps) {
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
      <path d="M2 8.4C5 7 8.6 7 12 8.8v11C8.6 18 5 18 2 19.4Z"/><path d="M22 8.4C19 7 15.4 7 12 8.8v11c3.4-1.8 7-1.8 10-.4Z"/><path d="M5 11v4.6M8 11v4.6M15.6 11v4.6"/><path d="M14 6 20 2"/>
    </svg>
  );
}

export default MoNguyenDinhChieuBaTriIcon;
