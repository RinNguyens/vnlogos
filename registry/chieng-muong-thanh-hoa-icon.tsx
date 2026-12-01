// Chiêng Mường xứ Thanh line icon (Mường Khô, Bá Thước · Thanh Hoá), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ChiengMuongThanhHoaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Chiêng Mường xứ Thanh". */
  title?: string;
};

/** Chiêng Mường xứ Thanh, Mường Khô, Bá Thước · Thanh Hoá. Line icon on the 24 px grid. */
export function ChiengMuongThanhHoaIcon({ size = 24, color, strokeWidth = 1.75, title = "Chiêng Mường xứ Thanh", ...props }: ChiengMuongThanhHoaIconProps) {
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
      <path d="M2 3.4h20"/><path d="M7 3.4v5.4M15.4 3.4v5.8M20 3.4v4.4"/><circle cx="7" cy="13.4" r="4.6"/><circle cx="15.4" cy="12.6" r="3.4"/><circle cx="20.2" cy="10.6" r="2"/><path d="M6 12.4h.01M14.6 11.8h.01"/><path d="M7 21.4l8-3"/>
    </svg>
  );
}

export default ChiengMuongThanhHoaIcon;
