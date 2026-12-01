// Rối nước Đào Thục line icon (Đông Anh · Hà Nội), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type RoiNuocIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Rối nước Đào Thục". */
  title?: string;
};

/** Rối nước Đào Thục, Đông Anh · Hà Nội. Line icon on the 24 px grid. */
export function RoiNuocIcon({ size = 24, color, strokeWidth = 1.75, title = "Rối nước Đào Thục", ...props }: RoiNuocIconProps) {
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
      <path d="M11.2 6c-.1-1.4 1.7-1.4 1.6 0"/><path d="M8.8 15.4C7 14.6 5.8 12.8 5.6 10.8M15.2 15.4c1.8-.8 3-2.6 3.2-4.6"/><path d="M8.4 18.6c-.4-2.6.8-5.2 3.6-5.2s4 2.6 3.6 5.2"/><path d="M2 18.6h20"/><path d="M4 21.4h4M10 21.4h4M16 21.4h4"/><circle cx="12" cy="9.2" r="3.2"/>
    </svg>
  );
}

export default RoiNuocIcon;
