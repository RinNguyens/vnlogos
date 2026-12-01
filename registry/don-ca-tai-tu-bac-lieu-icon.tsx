// Đờn ca tài tử ở Bạc Liêu line icon (Bạc Liêu · Cà Mau), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DonCaTaiTuBacLieuIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đờn ca tài tử ở Bạc Liêu". */
  title?: string;
};

/** Đờn ca tài tử ở Bạc Liêu, Bạc Liêu · Cà Mau. Line icon on the 24 px grid. */
export function DonCaTaiTuBacLieuIcon({ size = 24, color, strokeWidth = 1.75, title = "Đờn ca tài tử ở Bạc Liêu", ...props }: DonCaTaiTuBacLieuIconProps) {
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
      <circle cx="8" cy="15" r="4.5"/><path d="M11 12 18.6 4.4"/><path d="M17.6 3.4l2 2 1.4-2.4-1-1Z"/><path d="M12.6 10.4l1 1M14.6 8.4l1 1"/><path d="M16 20.5h5"/><path d="M2 21h11"/>
    </svg>
  );
}

export default DonCaTaiTuBacLieuIcon;
