// Đình Thổ Tang line icon (Thổ Tang, Vĩnh Tường · Phú Thọ mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DinhThoTangVinhTuongIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đình Thổ Tang". */
  title?: string;
};

/** Đình Thổ Tang, Thổ Tang, Vĩnh Tường · Phú Thọ mới. Line icon on the 24 px grid. */
export function DinhThoTangVinhTuongIcon({ size = 24, color, strokeWidth = 1.75, title = "Đình Thổ Tang", ...props }: DinhThoTangVinhTuongIconProps) {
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
      <path d="M2 11.2c2.6 0 4.6-1.6 5.6-4.2h8.8c1 2.6 3 4.2 5.6 4.2Z"/><path d="M8.4 7h7.2"/><path d="M5 11.2V19M9.6 11.2V19M14.4 11.2V19M19 11.2V19"/><path d="M2.6 19h18.8"/>
    </svg>
  );
}

export default DinhThoTangVinhTuongIcon;
