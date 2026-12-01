// Đồi A1 line icon (phường Điện Biên Phủ · Điện Biên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DoiA1DienBienPhuIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đồi A1". */
  title?: string;
};

/** Đồi A1, phường Điện Biên Phủ · Điện Biên. Line icon on the 24 px grid. */
export function DoiA1DienBienPhuIcon({ size = 24, color, strokeWidth = 1.75, title = "Đồi A1", ...props }: DoiA1DienBienPhuIconProps) {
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
      <path d="M2.6 18.6C3.8 11.4 7.4 8 12 8s8.2 3.4 9.4 10.6"/><path d="M9 8.8c.8 1.4 5.2 1.4 6 0"/><path d="M5 18 7 15.6 6 14.2 8.4 12.4"/><path d="M2 21h20"/>
    </svg>
  );
}

export default DoiA1DienBienPhuIcon;
