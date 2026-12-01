// Đồi chè Mộc Châu line icon (cao nguyên Mộc Châu · Sơn La), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DoiCheMocChauIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đồi chè Mộc Châu". */
  title?: string;
};

/** Đồi chè Mộc Châu, cao nguyên Mộc Châu · Sơn La. Line icon on the 24 px grid. */
export function DoiCheMocChauIcon({ size = 24, color, strokeWidth = 1.75, title = "Đồi chè Mộc Châu", ...props }: DoiCheMocChauIconProps) {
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
      <path d="M2 20.6C3.6 13 7.4 8.4 12 8.4s8.4 4.6 10 12.2"/><path d="M8.6 11.6c2.2-1 4.6-1 6.8 0M6 15c3.8-1.6 8.2-1.6 12 0M4.4 18.4c4.8-1.8 10.4-1.8 15.2 0"/><path d="M17.4 9V4.4"/><circle cx="17.4" cy="3.6" r="1.2"/>
    </svg>
  );
}

export default DoiCheMocChauIcon;
