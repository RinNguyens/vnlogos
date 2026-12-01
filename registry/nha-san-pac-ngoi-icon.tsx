// Nhà sàn Pác Ngòi line icon (Pác Ngòi · Ba Bể · Thái Nguyên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NhaSanPacNgoiIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nhà sàn Pác Ngòi". */
  title?: string;
};

/** Nhà sàn Pác Ngòi, Pác Ngòi · Ba Bể · Thái Nguyên. Line icon on the 24 px grid. */
export function NhaSanPacNgoiIcon({ size = 24, color, strokeWidth = 1.75, title = "Nhà sàn Pác Ngòi", ...props }: NhaSanPacNgoiIconProps) {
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
      <path d="M3 9.4 6.6 4.4h10.8L21 9.4Z"/><path d="M5 9.4v4.8h14V9.4"/><path d="M6.4 14.2v4.4M10 14.2v4.4M14 14.2v4.4M17.6 14.2v4.4"/><path d="M2 18.6h20"/><path d="M10.4 10.8h3.2v2h-3.2Z"/><path d="M4 21.6h4M15 21.6h5"/>
    </svg>
  );
}

export default NhaSanPacNgoiIcon;
