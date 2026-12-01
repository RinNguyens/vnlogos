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
      <path d="M14 15.4a5 5 0 0 1 9 0"/><path d="M1.5 17.6c.6-2.6 2-3.8 3.6-3.4.8-1.6 3.4-1.8 4.6 0 1.2.2 1.8 1.4 1.4 3.4"/><path d="M3.6 10.4h5.2v3.4H3.6Z"/><path d="M2.4 10.4 6.2 7.4l3.8 3"/><path d="M1.5 20.5h21"/>
    </svg>
  );
}

export default DinhCauPhuQuocIcon;
