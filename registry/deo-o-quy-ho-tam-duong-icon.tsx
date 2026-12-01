// Đèo Ô Quy Hồ line icon (Quốc lộ 4D · Tam Đường cũ · Lai Châu), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DeoOQuyHoTamDuongIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đèo Ô Quy Hồ". */
  title?: string;
};

/** Đèo Ô Quy Hồ, Quốc lộ 4D · Tam Đường cũ · Lai Châu. Line icon on the 24 px grid. */
export function DeoOQuyHoTamDuongIcon({ size = 24, color, strokeWidth = 1.75, title = "Đèo Ô Quy Hồ", ...props }: DeoOQuyHoTamDuongIconProps) {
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
      <path d="M2 12 8 6l3 2.6L15 4l7 6"/><path d="M6 21.4c3-.8 8-.6 8.4-2.2.4-1.6-5-1.2-4.8-2.8.2-1.6 5.6-1 6-2.6.3-1.2-2-1.4-1.6-2.6"/><path d="M3 15.6h4.6"/>
    </svg>
  );
}

export default DeoOQuyHoTamDuongIcon;
