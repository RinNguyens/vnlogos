// Sơn mài Tương Bình Hiệp line icon (Thủ Dầu Một · TP. Hồ Chí Minh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type SonMaiTuongBinhHiepIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Sơn mài Tương Bình Hiệp". */
  title?: string;
};

/** Sơn mài Tương Bình Hiệp, Thủ Dầu Một · TP. Hồ Chí Minh. Line icon on the 24 px grid. */
export function SonMaiTuongBinhHiepIcon({ size = 24, color, strokeWidth = 1.75, title = "Sơn mài Tương Bình Hiệp", ...props }: SonMaiTuongBinhHiepIconProps) {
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
      <rect x="3.5" y="3.5" width="17" height="13.5" rx="1"/><path d="M6.5 12.5c2.5-1.3 5.5-1.3 7.5.3"/><path d="M10.5 12c1-2.5 3-4 5.5-4.5"/><path d="M6.5 12.5 5.5 10"/><path d="M7 17l-1.5 4M17 17l1.5 4"/>
    </svg>
  );
}

export default SonMaiTuongBinhHiepIcon;
