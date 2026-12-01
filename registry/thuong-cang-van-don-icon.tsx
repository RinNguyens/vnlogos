// Thương cảng Vân Đồn line icon (Đặc khu Vân Đồn · Quảng Ninh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThuongCangVanDonIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Thương cảng Vân Đồn". */
  title?: string;
};

/** Thương cảng Vân Đồn, Đặc khu Vân Đồn · Quảng Ninh. Line icon on the 24 px grid. */
export function ThuongCangVanDonIcon({ size = 24, color, strokeWidth = 1.75, title = "Thương cảng Vân Đồn", ...props }: ThuongCangVanDonIconProps) {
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
      <path d="M2.6 16.4c1 1.6 8.4 1.8 11-.4l-.8-1H3.4Z"/><path d="M8 15V3.4"/><path d="M8.4 3.6c2.4.4 4 1.6 5 3.4l-.6 7H8.4Z"/><path d="M8.4 6.6h4.8M8.4 9.4h5M8.4 12h4.8"/><path d="M15.6 18.6h6.4v3.2M16.4 18.6c0-1.6 4.8-1.6 4.8 0"/><path d="M2 21h11"/>
    </svg>
  );
}

export default ThuongCangVanDonIcon;
