// Rừng Mường Phăng line icon (xã Mường Phăng · Điện Biên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type SoChiHuyMuongPhangIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Rừng Mường Phăng". */
  title?: string;
};

/** Rừng Mường Phăng, xã Mường Phăng · Điện Biên. Line icon on the 24 px grid. */
export function SoChiHuyMuongPhangIcon({ size = 24, color, strokeWidth = 1.75, title = "Rừng Mường Phăng", ...props }: SoChiHuyMuongPhangIconProps) {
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
      <path d="M3 17.6c1.4-2.4 3.4-3.6 5.6-3.6s4.2 1.2 5.6 3.6"/><path d="M4.4 17.6V21h8.4v-3.4"/><path d="M8 11c-2.6.2-4.4-1.4-3.8-3.6C3.6 5 6.2 2.8 9 3.8c1.8-1.6 5.4-1.2 6 1.4 2.2.2 3 3 1.4 4.6-1 1.4-3 1.4-4.2.8-1 1-3 1-4.2.4"/><path d="M11.6 10.4V14"/><path d="M16.4 21v-1.6a2 2 0 0 1 4 0V21"/><path d="M2 21h20"/>
    </svg>
  );
}

export default SoChiHuyMuongPhangIcon;
