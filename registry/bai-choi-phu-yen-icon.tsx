// Bài chòi line icon (Đắk Lắk), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BaiChoiPhuYenIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Bài chòi". */
  title?: string;
};

/** Bài chòi, Đắk Lắk. Line icon on the 24 px grid. */
export function BaiChoiPhuYenIcon({ size = 24, color, strokeWidth = 1.75, title = "Bài chòi", ...props }: BaiChoiPhuYenIconProps) {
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
      <path d="M5 9h8v11c0 1.2-8 1.2-8 0Z"/><path d="M6.6 9V3.4h2v5.6M9.6 9V2.6h2V9"/><path d="M16 21L19 3"/><path d="M19 3.4l3 1.6-3.4 1.4"/>
    </svg>
  );
}

export default BaiChoiPhuYenIcon;
