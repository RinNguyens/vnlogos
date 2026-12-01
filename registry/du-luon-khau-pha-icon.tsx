// Dù lượn đèo Khau Phạ line icon (Cao Phạ · Mù Cang Chải · Lào Cai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DuLuonKhauPhaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Dù lượn đèo Khau Phạ". */
  title?: string;
};

/** Dù lượn đèo Khau Phạ, Cao Phạ · Mù Cang Chải · Lào Cai. Line icon on the 24 px grid. */
export function DuLuonKhauPhaIcon({ size = 24, color, strokeWidth = 1.75, title = "Dù lượn đèo Khau Phạ", ...props }: DuLuonKhauPhaIconProps) {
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
      <path d="M3.6 8.6C5.4 4 18.6 4 20.4 8.6l-1.8.8C16.4 6.6 7.6 6.6 5.4 9.4Z"/><path d="M5.4 9.4 12 14.6l6.6-5.2"/><circle cx="12" cy="15.8" r="1.2"/><path d="M2 21c3-3 7-1.4 8-3s-1.4-2.4 0-3.4"/>
    </svg>
  );
}

export default DuLuonKhauPhaIcon;
