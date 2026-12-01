// Nhà thờ đổ Hải Lý line icon (Hải Hậu · Ninh Bình mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NhaThoHaiLyIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nhà thờ đổ Hải Lý". */
  title?: string;
};

/** Nhà thờ đổ Hải Lý, Hải Hậu · Ninh Bình mới. Line icon on the 24 px grid. */
export function NhaThoHaiLyIcon({ size = 24, color, strokeWidth = 1.75, title = "Nhà thờ đổ Hải Lý", ...props }: NhaThoHaiLyIconProps) {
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
      <path d="M6 16.5V8l1.5-1.5V5l2-2 1.5 2 1.5-1.5 2 2 1.5 2.5 2 1.5v7"/><path d="M10 16.5V11c0-1.6 2-3 2-3s2 1.4 2 3v5.5"/><path d="M2 17.5c1.2-1 2.4-1 3.6 0s2.4 1 3.6 0 2.4-1 3.6 0 2.4 1 3.6 0 2.4-1 3.6 0"/><path d="M4 20.5h5M13 20.5h7"/>
    </svg>
  );
}

export default NhaThoHaiLyIcon;
