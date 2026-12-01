// Nhà Công tử Bạc Liêu line icon (Sông Bạc Liêu · Cà Mau), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NhaCongTuBacLieuIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nhà Công tử Bạc Liêu". */
  title?: string;
};

/** Nhà Công tử Bạc Liêu, Sông Bạc Liêu · Cà Mau. Line icon on the 24 px grid. */
export function NhaCongTuBacLieuIcon({ size = 24, color, strokeWidth = 1.75, title = "Nhà Công tử Bạc Liêu", ...props }: NhaCongTuBacLieuIconProps) {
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
      <path d="M3 20V6h18v14"/><path d="M3 6V3.6h18V6M7 3.6V6M12 3.6V6M17 3.6V6"/><path d="M2 12.4h20"/><path d="M6 12.4v-2a1.4 1.4 0 0 1 2.8 0v2M10.6 12.4v-2a1.4 1.4 0 0 1 2.8 0v2M15.2 12.4v-2a1.4 1.4 0 0 1 2.8 0v2"/><path d="M10.4 20v-3.4a1.6 1.6 0 0 1 3.2 0V20"/><path d="M1.5 20.5h21"/>
    </svg>
  );
}

export default NhaCongTuBacLieuIcon;
