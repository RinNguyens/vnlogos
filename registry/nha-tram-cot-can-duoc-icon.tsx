// Nhà trăm cột Cần Đước line icon (Long Hựu (Cần Đước cũ) · Tây Ninh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NhaTramCotCanDuocIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nhà trăm cột Cần Đước". */
  title?: string;
};

/** Nhà trăm cột Cần Đước, Long Hựu (Cần Đước cũ) · Tây Ninh. Line icon on the 24 px grid. */
export function NhaTramCotCanDuocIcon({ size = 24, color, strokeWidth = 1.75, title = "Nhà trăm cột Cần Đước", ...props }: NhaTramCotCanDuocIconProps) {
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
      <path d="M2 11l3-4h14l3 4Z"/><path d="M4 11v8h16v-8"/><path d="M7 11v8M10 11v8M14 11v8M17 11v8"/><path d="M2.5 20.5h19"/>
    </svg>
  );
}

export default NhaTramCotCanDuocIcon;
