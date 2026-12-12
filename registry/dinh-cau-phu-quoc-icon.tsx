// Dinh Cậu Phú Quốc line icon (Dương Đông · Phú Quốc · An Giang), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DinhCauPhuQuocIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Dinh Cậu Phú Quốc". */
  title?: string;
};

/** Dinh Cậu Phú Quốc, Dương Đông · Phú Quốc · An Giang. Line icon on the 24 px grid. */
export function DinhCauPhuQuocIcon({ size = 24, color, strokeWidth = 1.75, title = "Dinh Cậu Phú Quốc", ...props }: DinhCauPhuQuocIconProps) {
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
      <path d="M13.58 15.76a4.65 4.65 0 0 1 8.37 0"/><path d="M1.95 17.8c.56-2.42 1.86-3.53 3.35-3.16 .74-1.49 3.16-1.67 4.28 0 1.11 .19 1.67 1.3 1.3 3.16"/><path d="M3.9 11.1h4.84v3.17H3.9Z"/><path d="M2.79 11.1L6.32 8.31l3.54 2.79"/><path d="M2 20.5h20"/>
    </svg>
  );
}

export default DinhCauPhuQuocIcon;
